import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

interface EmailOptions {
    email: string;
    subject: string;
    message: string;
}

const sendEmail = async (options: EmailOptions): Promise<void> => {
    // Create transporter
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD
        }
    });

    // Define email options
    const message = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: options.email,
        subject: options.subject,
        text: options.message
    };

    // Send email
    try {
        await transporter.sendMail(message);
        logger.info(`Email sent to ${options.email}`);
    } catch (error) {
        logger.error(`Error sending email: ${(error as Error).message}`);
        throw error;
    }
};

export { sendEmail }; 