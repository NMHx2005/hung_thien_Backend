import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/database';
import User from '../models/User';
import { logger } from '../utils/logger';

const DEFAULT_ADMIN_NAME = 'Administrator';
const DEFAULT_ADMIN_EMAIL = 'admin@example.com';
const DEFAULT_ADMIN_PASSWORD = 'Admin@123';

const seedAdmin = async () => {
    const adminEmail = process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME || DEFAULT_ADMIN_NAME;

    if (!process.env.MONGODB_URI) {
        logger.error('MONGODB_URI chưa được cấu hình trong .env');
        process.exit(1);
    }

    try {
        await connectDB();

        let admin = await User.findOne({ email: adminEmail });

        if (admin) {
            admin.name = adminName;
            admin.role = 'admin';
            if (adminPassword) {
                admin.password = adminPassword;
            }
            await admin.save();
            logger.info(`Cập nhật tài khoản admin (${adminEmail}) thành công`);
        } else {
            admin = new User({
                name: adminName,
                email: adminEmail,
                password: adminPassword,
                role: 'admin'
            });
            await admin.save();
            logger.info(`Tạo tài khoản admin mặc định (${adminEmail}) thành công`);
        }
    } catch (error) {
        logger.error('Không thể seed tài khoản admin:', error);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
};

seedAdmin();

