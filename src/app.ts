import express, { Express } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors, { CorsOptions } from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import idna from 'idna-uts46';

// Import routes
import router from './routes';

// Import middlewares
import { errorHandler } from './middlewares/errorHandler';

// Load environment variables
dotenv.config();

// Configure idna-uts46
idna.toAscii('example.com');

// Connect to database
import { connectDB } from './config/database';
connectDB();

// Initialize Express app
const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const defaultOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:3000'
];
const envOrigins = process.env.CORS_ORIGINS?.split(',').map((origin) => origin.trim()).filter(Boolean) ?? [];
const allowedOrigins = [...new Set([...envOrigins, ...defaultOrigins])];
const allowCredentials = process.env.CORS_ALLOW_CREDENTIALS
    ? process.env.CORS_ALLOW_CREDENTIALS === 'true'
    : true;

const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        callback(null, false);
    },
    credentials: allowCredentials,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(helmet());
app.use(morgan('dev'));

// Minimal OpenAPI spec (can be imported into Swagger Editor/UI)
const swaggerSpec = {
    openapi: '3.0.0',
    info: {
        title: 'Website Hung Thien API',
        version: '1.0.0',
        description: 'API documentation for Website Hung Thien'
    },
    servers: [
        { url: '/' }
    ],
    tags: [
        { name: 'Auth' },
        { name: 'Pages' },
        { name: 'Services' },
        { name: 'Contact' },
        { name: 'Events' }
    ],
    paths: {
        '/api/auth/login': {
            post: {
                tags: ['Auth'],
                summary: 'Đăng nhập',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: { type: 'string' },
                                    password: { type: 'string' }
                                },
                                required: ['email', 'password']
                            }
                        }
                    }
                },
                responses: { '200': { description: 'OK' } }
            }
        },
        '/api/auth/register': {
            post: {
                tags: ['Auth'],
                summary: 'Đăng ký',
                responses: { '201': { description: 'Created' } }
            }
        },
        '/api/auth/me': { get: { tags: ['Auth'], summary: 'Thông tin người dùng', responses: { '200': { description: 'OK' } } } },
        '/api/pages': { get: { tags: ['Pages'], summary: 'Danh sách trang', responses: { '200': { description: 'OK' } } } },
        '/api/pages/{id}': {
            get: {
                tags: ['Pages'],
                summary: 'Chi tiết trang theo ID',
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        },
        '/api/pages/slug/{slug}': {
            get: {
                tags: ['Pages'],
                summary: 'Chi tiết trang theo slug',
                parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        },
        '/api/services': { get: { tags: ['Services'], summary: 'Danh sách dịch vụ', responses: { '200': { description: 'OK' } } } },
        '/api/services/{id}': {
            get: {
                tags: ['Services'],
                summary: 'Chi tiết dịch vụ',
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        },
        '/api/contact': {
            post: {
                tags: ['Contact'],
                summary: 'Gửi form liên hệ',
                responses: { '201': { description: 'Created' } }
            },
            get: {
                tags: ['Contact'],
                summary: 'Danh sách liên hệ (admin)',
                responses: { '200': { description: 'OK' } }
            }
        },
        '/api/contact/{id}': {
            get: {
                tags: ['Contact'],
                summary: 'Chi tiết liên hệ',
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        },
        '/api/events': {
            get: {
                tags: ['Events'],
                summary: 'Danh sách tin tức/sự kiện',
                responses: { '200': { description: 'OK' } }
            }
        },
        '/api/events/{id}': {
            get: {
                tags: ['Events'],
                summary: 'Chi tiết tin tức/sự kiện theo ID',
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        },
        '/api/events/slug/{slug}': {
            get: {
                tags: ['Events'],
                summary: 'Chi tiết tin tức/sự kiện theo slug',
                parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
                responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } }
            }
        }
    }
};

// Serve OpenAPI spec JSON
app.get('/api-docs.json', (_req, res) => {
    res.json(swaggerSpec);
});

// Routes (centralized)
app.use(router);

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

export default app;