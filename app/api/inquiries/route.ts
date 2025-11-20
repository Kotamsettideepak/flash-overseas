import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import InquiryModel from '@/models/Inquiry';
import { inquirySchema } from '@/lib/validations/schemas';
import { sendEmail, getInquiryEmailTemplate } from '@/lib/utils/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = inquirySchema.parse(body);

    // Connect to database
    await connectDB();

    // Create inquiry
    const inquiry = await InquiryModel.create({
      ...validatedData,
      source: 'website',
    });

    // Send email notification
    if (process.env.EMAIL_TO) {
      await sendEmail({
        to: process.env.EMAIL_TO,
        subject: 'New Inquiry from Website',
        html: getInquiryEmailTemplate(validatedData),
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry submitted successfully',
        data: inquiry,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating inquiry:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation error',
          details: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit inquiry',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '10');
    const page = parseInt(searchParams.get('page') || '1');

    await connectDB();

    const query = status ? { status } : {};
    const skip = (page - 1) * limit;

    const [inquiries, total] = await Promise.all([
      InquiryModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      InquiryModel.countDocuments(query),
    ]);

    return NextResponse.json({
      success: true,
      data: inquiries,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch inquiries',
      },
      { status: 500 }
    );
  }
}

