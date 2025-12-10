import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'

// Initialize Resend only if API key exists
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const formSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  phone: z.string().min(4).max(20),
  companyName: z.string().max(100).optional(),
  projectType: z.array(z.string()).min(1).max(10),
  industry: z.string().min(2).max(100),
  targetAudience: z.string().max(500).optional(),
  keyFeatures: z.array(z.string()).min(1).max(20),
  designPreference: z.enum(['modern-minimalist', 'bold-creative', 'professional-corporate', 'custom']),
  hasExistingWebsite: z.enum(['yes', 'no']),
  existingWebsiteUrl: z.string().url().max(500).optional().or(z.literal('')),
  timeline: z.enum(['urgent', '1-3-months', '3-6-months', 'flexible']),
  budgetRange: z.string().min(1).max(50),
  projectGoals: z.array(z.string()).min(1).max(10),
  specificRequirements: z.string().max(2000).optional(),
  // Honeypot field for spam protection (hidden from users)
  website: z.string().max(0).optional(),
})

// Helper function to format labels
const formatLabel = (value: string, options: { value: string; label: string }[]): string => {
  return options.find(opt => opt.value === value)?.label || value
}

const projectTypeLabels: Record<string, string> = {
  'website': 'Website',
  'web-app': 'Web Application',
  'ecommerce': 'E-commerce Store',
  'landing-page': 'Landing Page',
  'other': 'Other',
}

const designPreferenceLabels: Record<string, string> = {
  'modern-minimalist': 'Modern/Minimalist',
  'bold-creative': 'Bold/Creative',
  'professional-corporate': 'Professional/Corporate',
  'custom': 'Custom Design',
}

const timelineLabels: Record<string, string> = {
  'urgent': 'Urgent (Less than 1 month)',
  '1-3-months': '1-3 Months',
  '3-6-months': '3-6 Months',
  'flexible': 'Flexible',
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Spam protection: Check honeypot field
    if (body.website && body.website.length > 0) {
      // Bot detected - return success silently to avoid revealing the honeypot
      return NextResponse.json(
        { success: true, message: 'Thank you for your inquiry!' },
        { status: 200 }
      )
    }
    
    // Rate limiting check (basic - consider using Redis or similar for production)
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    // In production, implement proper rate limiting here
    
    // Validate the data
    const validatedData = formSchema.parse(body)

    // Format project types
    const projectTypesFormatted = validatedData.projectType
      .map(type => projectTypeLabels[type] || type)
      .join(', ')

    // Create email HTML
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .section { margin-bottom: 25px; }
            .label { font-weight: bold; color: #3b82f6; margin-bottom: 5px; display: block; }
            .value { color: #1f2937; margin-bottom: 15px; }
            .divider { border-top: 1px solid #e5e7eb; margin: 20px 0; }
            .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">New Project Inquiry</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">DestinyStar Contact Form</p>
            </div>
            <div class="content">
              <div class="section">
                <span class="label">Contact Information</span>
                <div class="value">
                  <strong>Name:</strong> ${validatedData.name}<br>
                  <strong>Email:</strong> ${validatedData.email}<br>
                  <strong>Phone:</strong> ${validatedData.phone}<br>
                  ${validatedData.companyName ? `<strong>Company:</strong> ${validatedData.companyName}<br>` : ''}
                </div>
              </div>

              <div class="divider"></div>

              <div class="section">
                <span class="label">Project Details</span>
                <div class="value">
                  <strong>Project Type:</strong> ${projectTypesFormatted}<br>
                  <strong>Industry:</strong> ${validatedData.industry}<br>
                  ${validatedData.targetAudience ? `<strong>Target Audience:</strong> ${validatedData.targetAudience}<br>` : ''}
                  <strong>Timeline:</strong> ${timelineLabels[validatedData.timeline] || validatedData.timeline}<br>
                  <strong>Budget:</strong> USD ${validatedData.budgetRange}<br>
                </div>
              </div>

              <div class="divider"></div>

              <div class="section">
                <span class="label">Design & Features</span>
                <div class="value">
                  <strong>Design Preference:</strong> ${designPreferenceLabels[validatedData.designPreference] || validatedData.designPreference}<br>
                  <strong>Key Features:</strong> ${validatedData.keyFeatures.join(', ')}<br>
                </div>
              </div>

              <div class="divider"></div>

              <div class="section">
                <span class="label">Project Goals</span>
                <div class="value">${validatedData.projectGoals.join(', ')}</div>
              </div>

              ${validatedData.hasExistingWebsite === 'yes' && validatedData.existingWebsiteUrl ? `
                <div class="divider"></div>
                <div class="section">
                  <span class="label">Existing Website</span>
                  <div class="value">
                    <strong>URL:</strong> <a href="${validatedData.existingWebsiteUrl}" target="_blank">${validatedData.existingWebsiteUrl}</a>
                  </div>
                </div>
              ` : ''}

              ${validatedData.specificRequirements ? `
                <div class="divider"></div>
                <div class="section">
                  <span class="label">Specific Requirements</span>
                  <div class="value">${validatedData.specificRequirements}</div>
                </div>
              ` : ''}

              <div class="footer">
                <p>This email was sent from the DestinyStar contact form.</p>
                <p>Submitted on: ${new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `

    // Send email using Resend (if configured)
    if (resend) {
      const recipientEmail = process.env.CONTACT_EMAIL || process.env.RESEND_FROM_EMAIL || 'your-email@example.com'
      
      try {
        const { data, error } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'DestinyStar <onboarding@resend.dev>',
          to: [recipientEmail],
          replyTo: validatedData.email,
          subject: `New Project Inquiry from ${validatedData.name} - ${projectTypesFormatted}`,
          html: emailHtml,
        })

        if (error) {
          console.error('Resend error:', error)
          // Still return success to user, but log the error
        } else {
          console.log('Email sent successfully:', data)
        }
      } catch (emailError) {
        console.error('Error sending email:', emailError)
        // Still return success to user, but log the error
      }
    } else {
      console.log('Resend not configured - email would be sent to:', validatedData.email)
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Thank you for your inquiry! We will get back to you soon.' 
      },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Validation error', 
          errors: error.errors 
        },
        { status: 400 }
      )
    }

    console.error('Error processing form submission:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'An error occurred while processing your request.' 
      },
      { status: 500 }
    )
  }
}


