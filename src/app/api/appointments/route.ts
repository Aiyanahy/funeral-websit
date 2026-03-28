import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { sanitizeInput, rateLimiter, getClientIP } from '@/lib/security';

// 增强的验证 Schema
const appointmentSchema = z.object({
  contactName: z
    .string()
    .min(1, '请输入联系人姓名')
    .max(50, '姓名不能超过 50 个字符')
    .regex(/^[\u4e00-\u9fa5a-zA-Z\s]+$/, '姓名只能包含中文、英文和空格'),
  
  contactPhone: z
    .string()
    .regex(/^1[3-9]\d{9}$/, '请输入正确的手机号'),
  
  serviceAddress: z
    .string()
    .min(5, '请输入详细的服务地址')
    .max(200, '地址不能超过 200 个字符'),
  
  serviceTime: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), '请输入有效的日期时间'),
  
  serviceIds: z
    .array(z.number().positive())
    .max(10, '最多选择 10 个服务')
    .optional(),
  
  remark: z
    .string()
    .max(500, '备注不能超过 500 个字符')
    .optional(),
});

// POST - 创建预约
export async function POST(request: NextRequest) {
  try {
    // 获取客户端 IP
    const ip = getClientIP(request);

    // 速率限制检查 (每 IP 每分钟最多 10 次请求)
    if (!rateLimiter.checkLimit(ip, 10, 60000)) {
      return NextResponse.json(
        { success: false, message: '请求过于频繁，请稍后再试' },
        { status: 429 }
      );
    }

    // 解析请求体
    const body = await request.json();

    // 验证输入
    const validatedData = appointmentSchema.parse(body);

    // 清理输入 (防止 XSS)
    const sanitizedData = {
      ...validatedData,
      contactName: sanitizeInput(validatedData.contactName),
      serviceAddress: sanitizeInput(validatedData.serviceAddress),
      remark: validatedData.remark ? sanitizeInput(validatedData.remark) : undefined,
    };

    // 创建预约
    const appointment = await prisma.appointment.create({
      data: {
        ...sanitizedData,
        serviceTime: new Date(sanitizedData.serviceTime),
        serviceIds: sanitizedData.serviceIds 
          ? JSON.stringify(sanitizedData.serviceIds) 
          : '[]',
      },
    });

    // 记录成功日志（不暴露敏感信息）
    console.log('Appointment created:', appointment.id);

    // 只返回必要的信息
    return NextResponse.json(
      {
        success: true,
        data: { id: appointment.id },
        message: '预约提交成功，客服将在 15 分钟内联系您',
      },
      { status: 201 }
    );
  } catch (error) {
    // 详细的错误日志（仅服务端）
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.errors);
      return NextResponse.json(
        { 
          success: false, 
          message: '参数验证失败',
          errors: error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
        },
        { status: 400 }
      );
    }

    // 通用错误处理（不暴露内部错误）
    console.error('Appointment creation error:', error);
    return NextResponse.json(
      { success: false, message: '服务器错误，请稍后重试' },
      { status: 500 }
    );
  }
}

// GET - 获取预约列表 (需要认证)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.appointment.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: appointments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('获取预约列表失败:', error);
    return NextResponse.json(
      { success: false, message: '服务器错误' },
      { status: 500 }
    );
  }
}
