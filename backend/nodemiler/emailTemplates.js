export const VERIFICATION_EMAIL_TEMPLATE = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify Your Email</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(to right, #1e40af, #3b82f6); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">Verify Your Email</h1>
      </div>
      <div style="background-color: #f9f9f9; padding: 25px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Dear Devotee,</p>
        <p>Thank you for registering for the upcoming spiritual event. To complete your registration, please verify your email using the code below:</p>
        <div style="text-align: center; margin: 30px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1e40af;">{verificationCode}</span>
        </div>
        <p>Enter this verification code in the app to confirm your email. This code will expire in <strong>15 minutes</strong> for security reasons.</p>
        <p>If you didn’t register for this event, you can safely ignore this email.</p>
        <br>
        <p>Warm regards,<br><strong>Event Management Team</strong></p>
      </div>
      <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>
    </body>
    </html>
    `;


export const PASSWORD_RESET_REQUEST_TEMPLATE = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your Password</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(to right, #1e40af, #3b82f6); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">Reset Your Password</h1>
      </div>
      <div style="background-color: #f9f9f9; padding: 25px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Dear Devotee,</p>
        <p>We received a request to reset your password for your event account. If you didn’t make this request, please ignore this email.</p>
        <p>To reset your password, click the button below:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="{resetURL}" style="background-color: #1e40af; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
        </div>
        <p>This link will expire in <strong>1 hour</strong> for your security.</p>
        <br>
        <p>Warm regards,<br><strong>Event Management Team</strong></p>
      </div>
      <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>
    </body>
    </html>
    `;


export const PASSWORD_RESET_SUCCESS_TEMPLATE = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Password Reset Successful</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(to right, #1e40af, #3b82f6); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">Password Reset Successful</h1>
      </div>
      <div style="background-color: #f9f9f9; padding: 25px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Dear Devotee,</p>
        <p>Your password has been successfully updated. You can now log in to your account using your new credentials.</p>
        <div style="text-align: center; margin: 30px 0;">
          <div style="background-color: #1e40af; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
            ✓
          </div>
        </div>
        <p>If you did not initiate this change, please contact our support team immediately.</p>
        <p>For your safety, we recommend that you:</p>
        <ul>
          <li>Use a strong, unique password.</li>
          <li>Never share your password with others.</li>
          <li>Change your password periodically.</li>
        </ul>
        <br>
        <p>Warm regards,<br><strong>Event Management Team</strong></p>
      </div>
      <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>
    </body>
    </html>
    `;



export const EVENT_UPDATE_TEMPLATE = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Event Update</title>     
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(to right, #1e40af, #3b82f6); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">Event Update</h1>
      </div>  
      <div style="background-color: #f9f9f9; padding: 25px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <p>Dear Devotee,</p>
        <p>{eventUpdateMessage}</p>
        <br>
        <p>Warm regards,<br><strong>Event Management Team</strong></p>
      </div>
      <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>    
    </body>
    </html>
    `;