import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// 验证 Schema
const appointmentSchema = z.object({
  contactName: z.string().min(1, '请输入联系人姓名'),
  contactPhone: z.string().regex(/^1[3-9]\d{9}$/, '请输入正确的手机号'),
  serviceAddress: z.string().min(1, '请输入服务地址'),
  serviceTime: z.string(),
  serviceIds: z.array(z.number()).optional(),
  remark: z.string().optional(),
});

// POST - 创建预约
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = appointmentSchema.parse(body);

    const appointment = await prisma.appointment.create({
      data: {
        contactName: data.contactName,
        contactPhone: data.contactPhone,
        serviceAddress: data.serviceAddress,
        serviceTime: new Date(data.serviceTime),
        serviceIds: data.serviceIds ? JSON.stringify(data.serviceIds) : null,
        remark: data.remark,
      },
    });

    return NextResponse.json({
      success: true,
      data: appointment,
      message: '预约提交成功，客服将在 15 分钟内联系您',
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: '参数验证失败', errors: error.errors },
        { status: 400 }
      );
    }

    console.error('预约创建失败:', error);
    return NextResponse.json(
      { success: false, message: '服务器错误' },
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
