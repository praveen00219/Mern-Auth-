import {
	PASSWORD_RESET_REQUEST_TEMPLATE,
	PASSWORD_RESET_SUCCESS_TEMPLATE,
	VERIFICATION_EMAIL_TEMPLATE,
} from "./emailTemplates.js";

import transporter, { sender } from "./nodemailer.config.js";

export const sendVerificationEmail = async (email, verificationToken) => {
	try {
		const mailOptions = {
			from: `"${sender.name}" <${sender.email}>`,
			to: email,
			subject: "Verify your email",
			html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
		};

		const response = await transporter.sendMail(mailOptions);
		console.log("Verification email sent successfully", response.messageId);
		return response;
	} catch (error) {
		console.error(`Error sending verification email`, error);
		throw new Error(`Error sending verification email: ${error.message}`);
	}
};

export const sendWelcomeEmail = async (email, name) => {
	try {
		const welcomeHtml = `
							<!DOCTYPE html>
							<html>
							<head>
							<meta charset="utf-8">
							<title>Welcome to the Devotee Event Platform</title>
							</head>
							<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f9f9f9; padding: 20px;">
							<div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); padding: 25px;">
								<h2 style="color: #1e40af; text-align: center;">Welcome to the Devotee Registration & Event Management Platform</h2>
								<p>Dear ${name},</p>
								<p>Thank you for registering for the upcoming spiritual event. Your participation is now confirmed, and a unique <strong>QR code</strong> has been generated for you.</p>
								<p>Please use this QR code to access food sessions, event activities, and other facilities during the gathering.</p>
								<p>You’ll also receive timely notifications and updates directly through this platform, ensuring you don’t miss any sessions or announcements.</p>
								<br>
								<p style="margin-bottom: 0;">With warm regards,</p>
								<p style="font-weight: bold; color: #1e40af;">Event Management Team</p>
								<p style="font-size: 0.9em; color: #555;">(This is an automated message. Please do not reply.)</p>
							</div>
							</body>
							</html>
							`;


		const mailOptions = {
			from: `"${sender.name}" <${sender.email}>`,
			to: email,
			subject: "Welcome to the Devotee Event Platform",
			html: welcomeHtml,
		};

		const response = await transporter.sendMail(mailOptions);
		console.log("Welcome email sent successfully", response.messageId);
		return response;
	} catch (error) {
		console.error(`Error sending welcome email`, error);
		throw new Error(`Error sending welcome email: ${error.message}`);
	}
};

export const sendPasswordResetEmail = async (email, resetURL) => {
	try {
		const mailOptions = {
			from: `"${sender.name}" <${sender.email}>`,
			to: email,
			subject: "Reset your password",
			html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
		};

		const response = await transporter.sendMail(mailOptions);
		console.log("Password reset email sent successfully", response.messageId);
		return response;
	} catch (error) {
		console.error(`Error sending password reset email`, error);
		throw new Error(`Error sending password reset email: ${error.message}`);
	}
};

export const sendResetSuccessEmail = async (email) => {
	try {
		const mailOptions = {
			from: `"${sender.name}" <${sender.email}>`,
			to: email,
			subject: "Password Reset Successful",
			html: PASSWORD_RESET_SUCCESS_TEMPLATE,
		};

		const response = await transporter.sendMail(mailOptions);
		console.log("Password reset success email sent successfully", response.messageId);
		return response;
	} catch (error) {
		console.error(`Error sending password reset success email`, error);
		throw new Error(`Error sending password reset success email: ${error.message}`);
	}
};

