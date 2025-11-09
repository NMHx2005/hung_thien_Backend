import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

interface Config {
    env: string;
    port: number;
    mongoURI: string;
    jwtSecret: string;
    jwtExpiresIn: string;
    jwtCookieExpire: number;
    uploadPath: string;
    maxFileSize: number;
    clientURL: string;
    email: {
        host: string;
        port: number;
        secure: boolean;
        auth: {
            user: string;
            pass: string;
        };
        from: string;
    };
    rateLimits: {
        windowMs: number;
        max: number;
    };
}

// Default config object
const config: Config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    mongoURI: process.env.MONGODB_URI || 'mongodb+srv://hungnm22092005:YGwqURSFndYmtQFU@cluster0.v7bagpb.mongodb.net/Website_Hung_Thien',
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '30d',
    jwtCookieExpire: parseInt(process.env.JWT_COOKIE_EXPIRE || '30', 10),
    uploadPath: process.env.UPLOAD_PATH || path.join(__dirname, '../../public/uploads'),
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880', 10), // 5MB in bytes
    clientURL: process.env.CLIENT_URL || 'http://localhost:3000',
    email: {
        host: process.env.EMAIL_HOST || 'smtp.example.com',
        port: parseInt(process.env.EMAIL_PORT || '587', 10),
        secure: process.env.EMAIL_SECURE === 'true',
        auth: {
            user: process.env.EMAIL_USER || 'user@example.com',
            pass: process.env.EMAIL_PASS || 'password',
        },
        from: process.env.EMAIL_FROM || '"Company Website" <no-reply@yourcompany.com>',
    },
    rateLimits: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 100, // limit each IP to 100 requests per windowMs
    },
};

// Environment specific configurations
if (config.env === 'development') {
    // Development specific config
    console.log('Running in development mode');
} else if (config.env === 'production') {
    // Production specific config
    console.log('Running in production mode');
} else if (config.env === 'test') {
    // Test specific config
    console.log('Running in test mode');
}

export default config;