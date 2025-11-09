import config from '../config/config';
import { logger } from '../utils/logger';
import { IContact } from '../types/models';
import nodemailer from 'nodemailer';

// Create transporter
const transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: {
        user: config.email.auth.user,
        pass: config.email.auth.pass,
    },
});

// Verify connection configuration
transporter.verify()
    .then(() => logger.info('SMTP server connection verified'))
    .catch((err: Error) => logger.error(`SMTP connection error: ${err.message}`));

/**
 * Send email
 * @param to Email recipient
 * @param subject Email subject
 * @param html Email content (HTML)
 * @param text Email content (plain text)
 * @returns Promise
 */
export const sendEmail = async (
    to: string,
    subject: string,
    html: string,
    text: string = ''
): Promise<boolean> => {
    try {
        const mailOptions = {
            from: config.email.from,
            to,
            subject,
            text: text || html.replace(/<[^>]*>/g, ''), // Strip HTML if text not provided
            html,
        };

        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        logger.error(`Email send error: ${(error as Error).message}`);
        return false;
    }
};

/**
 * Send welcome email
 * @param name User name
 * @param email User email
 * @returns Promise
 */
export const sendWelcomeEmail = async (name: string, email: string): Promise<boolean> => {
    const subject = 'Chào mừng đến với Website của chúng tôi';
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Xin chào ${name}!</h2>
      <p>Chúng tôi rất vui mừng chào đón bạn đến với website của công ty chúng tôi.</p>
      <p>Tài khoản của bạn đã được tạo thành công với email: <strong>${email}</strong></p>
      <p>Bạn có thể đăng nhập và bắt đầu khám phá các dịch vụ của chúng tôi ngay bây giờ.</p>
      <p>Nếu bạn có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ với chúng tôi.</p>
      <p>Trân trọng,<br>Đội ngũ ${config.email.from.split('<')[0].trim()}</p>
    </div>
  `;

    return await sendEmail(email, subject, html);
};

/**
 * Send password reset email
 * @param name User name
 * @param email User email
 * @param resetToken Reset token
 * @returns Promise
 */
export const sendPasswordResetEmail = async (
    name: string,
    email: string,
    resetToken: string
): Promise<boolean> => {
    const resetUrl = `${config.clientURL}/reset-password/${resetToken}`;
    const subject = 'Đặt lại mật khẩu của bạn';
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Xin chào ${name}!</h2>
      <p>Bạn nhận được email này vì bạn (hoặc ai đó) đã yêu cầu đặt lại mật khẩu.</p>
      <p>Vui lòng nhấp vào liên kết dưới đây để đặt lại mật khẩu của bạn:</p>
      <p><a href="${resetUrl}" style="background-color: #4CAF50; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">Đặt lại mật khẩu</a></p>
      <p>Liên kết này sẽ hết hạn sau 60 phút.</p>
      <p>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này và mật khẩu của bạn sẽ không thay đổi.</p>
      <p>Trân trọng,<br>Đội ngũ ${config.email.from.split('<')[0].trim()}</p>
    </div>
  `;

    return await sendEmail(email, subject, html);
};

/**
 * Send contact form confirmation
 * @param contact Contact form data
 * @returns Promise
 */
export const sendContactConfirmation = async (contact: IContact): Promise<boolean> => {
    const subject = 'Xác nhận yêu cầu liên hệ của bạn';
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Xin chào ${contact.name}!</h2>
      <p>Cảm ơn bạn đã liên hệ với chúng tôi. Chúng tôi đã nhận được tin nhắn của bạn.</p>
      <p>Dưới đây là thông tin bạn đã gửi:</p>
      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p><strong>Tên:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        ${contact.phone ? `<p><strong>Số điện thoại:</strong> ${contact.phone}</p>` : ''}
        <p><strong>Tin nhắn:</strong></p>
        <p style="white-space: pre-line;">${contact.message}</p>
      </div>
      <p>Chúng tôi sẽ phản hồi bạn trong thời gian sớm nhất.</p>
      <p>Trân trọng,<br>Đội ngũ ${config.email.from.split('<')[0].trim()}</p>
    </div>
  `;

    return await sendEmail(contact.email, subject, html);
};

/**
 * Send new contact notification to admin
 * @param contact Contact form data
 * @param adminEmail Admin email address
 * @returns Promise
 */
export const sendNewContactNotification = async (
  contact: IContact,
  adminEmail: string
): Promise<boolean> => {
  const subject = 'Yêu cầu liên hệ mới từ website';
  const createdAt = contact.createdAt ?? new Date(); // Giá trị mặc định nếu undefined
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Có một yêu cầu liên hệ mới!</h2>
      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p><strong>Tên:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        ${contact.phone ? `<p><strong>Số điện thoại:</strong> ${contact.phone}</p>` : ''}
        <p><strong>Tin nhắn:</strong></p>
        <p style="white-space: pre-line;">${contact.message}</p>
        <p><strong>Thời gian:</strong> ${new Date(createdAt).toLocaleString('vi-VN')}</p>
      </div>
      <p>Vui lòng đăng nhập vào hệ thống quản trị để xem chi tiết và phản hồi.</p>
    </div>
  `;

  return await sendEmail(adminEmail, subject, html);
};

export default {
    sendEmail,
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendContactConfirmation,
    sendNewContactNotification
};