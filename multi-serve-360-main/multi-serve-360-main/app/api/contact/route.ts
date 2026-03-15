import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

interface ContactFormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number.parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()

    if (!body.name || !body.email || !body.phone || !body.service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const createMutation = `
      mutation CreateEnquiry {
        createEnquiry(
          data: {
            name: "${body.name}"
            email: "${body.email}"
            phone: "${body.phone}"
            service: "${body.service}"
            message: "${body.message || ""}"
            createdAt: "${new Date().toISOString()}"
          }
        ) {
          id
        }
      }
    `

    const createResponse = await fetch(process.env.NEXT_PUBLIC_HYGRAPH_ENDPOINT!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_HYGRAPH_TOKEN}`,
      },
      body: JSON.stringify({ query: createMutation }),
    })

    const createData = await createResponse.json();
    const enquiryId = createData?.data?.createEnquiry?.id

    const adminEmailContent = `
      <h2>New Inquiry from Multi Serve 360 Website</h2>
      <p><strong>Name:</strong> ${body.name}</p>
      <p><strong>Email:</strong> ${body.email}</p>
      <p><strong>Phone:</strong> ${body.phone}</p>
      <p><strong>Service Interest:</strong> ${body.service}</p>
      <p><strong>Message:</strong></p>
      <p>${body.message || "No additional message"}</p>
      <hr />
      <p><small>This is an automated email. Please reply to ${body.email}</small></p>
    `

    const clientEmailContent = `
      <h2>Thank You for Your Inquiry!</h2>
      <p>Dear ${body.name},</p>
      <p>Thank you for reaching out to <strong>Multi Serve 360</strong>. We have received your inquiry regarding <strong>${body.service}</strong>.</p>
      <p>Our team will get back to you within 24 hours.</p>
      <p><strong>Your Details:</strong></p>
      <ul>
        <li>Email: ${body.email}</li>
        <li>Phone: ${body.phone}</li>
        <li>Service: ${body.service}</li>
      </ul>
      <p>Best regards,<br />Multi Serve 360 Team</p>
    `

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL || "admin@multiserve360.com",
      subject: `New Inquiry: ${body.service} - ${body.name}`,
      html: adminEmailContent,
    })

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: body.email,
      subject: "We Received Your Inquiry - Multi Serve 360",
      html: clientEmailContent,
    })

    if (enquiryId) {
      const publishMutation = `
        mutation PublishEnquiry {
          publishEnquiry(where: { id: "${enquiryId}" }) {
            id
          }
        }
      `

      await fetch(process.env.NEXT_PUBLIC_HYGRAPH_ENDPOINT!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_HYGRAPH_TOKEN}`,
        },
        body: JSON.stringify({ query: publishMutation }),
      })
    }

    return NextResponse.json({ message: "Inquiry submitted and saved successfully" }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to process inquiry" }, { status: 500 })
  }
}
