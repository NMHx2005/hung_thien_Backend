import mongoose from 'mongoose';
import { logger } from '../utils/logger';

const connectDB = async (): Promise<void> => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI as string, {
            serverSelectionTimeoutMS: 30000, // Tăng timeout lên 30 giây
            socketTimeoutMS: 45000, // Tăng socket timeout
            connectTimeoutMS: 30000, // Tăng connect timeout
            maxPoolSize: 10, // Giới hạn số lượng kết nối
            minPoolSize: 5, // Duy trì ít nhất 5 kết nối
            retryWrites: true, // Tự động thử lại khi ghi thất bại
            retryReads: true // Tự động thử lại khi đọc thất bại
        });

        logger.info(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        process.exit(1);
    }
};

export default connectDB; 