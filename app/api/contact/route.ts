import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations/schemas';
import { sendEmail, getContactEmailTemplate } from '@/lib/utils/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = contactFormSchema.parse(body);

    // Send email notification
    if (process.env.EMAIL_TO) {
      const emailResult = await sendEmail({
        to: process.env.EMAIL_TO,
        subject: `New Contact Form: ${validatedData.subject}`,
        html: getContactEmailTemplate(validatedData),
      });

      if (!emailResult.success) {
        throw new Error('Failed to send email');
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully. We will get back to you soon.',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error processing contact form:', error);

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
        error: 'Failed to send message. Please try again.',
      },
      { status: 500 }
    );
  }
}

