import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

// Create Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,        // itsmezayynn@gmail.com
    pass: process.env.EMAIL_PASSWORD     // okhu mmqk myqe edma
  }
})

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.log('❌ Email service error:', error)
  } else {
    console.log('✅ Email service ready. Can send emails now.')
  }
})

export async function sendPasswordResetEmail(email, resetToken, resetLink) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request - Microservices Auth',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
            .content { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
            .header { color: #333; margin-bottom: 20px; }
            .button { display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .token { background: #f0f0f0; padding: 15px; border-radius: 6px; word-break: break-all; font-family: monospace; font-size: 12px; }
            .footer { color: #666; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="content">
              <h2 class="header">Password Reset Request</h2>
              
              <p>Hello,</p>
              
              <p>We received a request to reset your password for your Microservices Auth account. If you didn't make this request, please ignore this email.</p>
              
              <p><strong>Click the link below to reset your password:</strong></p>
              
              <a href="${resetLink}" class="button">Reset Password</a>
              
              <p>Or copy and paste this link in your browser:</p>
              <p>${resetLink}</p>
              
              <p>This link will expire in <strong>1 hour</strong>.</p>
              
              <p>If the button doesn't work, here's your reset token:</p>
              <div class="token">${resetToken}</div>
              
              <div class="footer">
                <p>If you have questions, please contact support.</p>
                <p>&copy; 2025 Microservices Auth Application</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `Password Reset Request\n\nReset your password here: ${resetLink}\n\nThis link expires in 1 hour.`
    }

    // Send email
    const info = await transporter.sendMail(mailOptions)
    
    console.log('✅ Email sent successfully')
    console.log('   Message ID:', info.messageId)
    console.log('   Recipient:', email)
    
    return { 
      success: true, 
      message: 'Password reset email sent successfully',
      messageId: info.messageId 
    }
  } catch (error) {
    console.error('❌ Failed to send email:', error.message)
    return { 
      success: false, 
      message: 'Failed to send email',
      error: error.message 
    }
  }
}

export async function testEmailService() {
  try {
    console.log('\nTesting email service...')
    await transporter.verify()
    console.log('✅ Email service verified and working')
    return true
  } catch (error) {
    console.error('❌ Email service test failed:', error.message)
    return false
  }
}