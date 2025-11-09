// App Constants
export const APP_NAME = 'Server Website';
export const API_VERSION = 'v1';

// User Roles
export enum UserRole {
    ADMIN = 'admin',
    EDITOR = 'editor'
}

// Auth Constants
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_RESET_EXPIRES = 60 * 60 * 1000; // 1 hour in milliseconds
export const ACCESS_TOKEN_EXPIRES = '1d'; // 1 day
export const REFRESH_TOKEN_EXPIRES = '30d'; // 30 days

// File Upload Constants
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = {
    IMAGE: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    DOCUMENT: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
};

// Pagination Constants
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE = 1;

// Response Status Codes
export enum StatusCode {
    OK = 200,
    CREATED = 201,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    INTERNAL_SERVER = 500,
    TOO_MANY_REQUESTS = 429
}

// Response Messages
export const MESSAGES = {
    AUTH: {
        LOGIN_SUCCESS: 'Đăng nhập thành công',
        LOGIN_FAILED: 'Email hoặc mật khẩu không đúng',
        REGISTER_SUCCESS: 'Đăng ký thành công',
        LOGOUT_SUCCESS: 'Đăng xuất thành công',
        PASSWORD_RESET_EMAIL_SENT: 'Email đặt lại mật khẩu đã được gửi',
        PASSWORD_RESET_SUCCESS: 'Đặt lại mật khẩu thành công',
        PASSWORD_RESET_FAILED: 'Token đặt lại mật khẩu không hợp lệ hoặc đã hết hạn',
        UNAUTHORIZED: 'Không được phép truy cập tài nguyên này',
        TOKEN_EXPIRED: 'Token đã hết hạn, vui lòng đăng nhập lại'
    },
    USER: {
        NOT_FOUND: 'Không tìm thấy người dùng',
        ALREADY_EXISTS: 'Email đã được sử dụng',
        CREATED: 'Người dùng đã được tạo thành công',
        UPDATED: 'Thông tin người dùng đã được cập nhật thành công',
        DELETED: 'Người dùng đã được xóa thành công'
    },
    PAGE: {
        NOT_FOUND: 'Không tìm thấy trang',
        CREATED: 'Trang đã được tạo thành công',
        UPDATED: 'Trang đã được cập nhật thành công',
        DELETED: 'Trang đã được xóa thành công'
    },
    EVENT: {
        NOT_FOUND: 'Không tìm thấy tin tức/sự kiện',
        CREATED: 'Tin tức/sự kiện đã được tạo thành công',
        UPDATED: 'Tin tức/sự kiện đã được cập nhật thành công',
        DELETED: 'Tin tức/sự kiện đã được xóa thành công'
    },
    COMMON: {
        SERVER_ERROR: 'Lỗi máy chủ, vui lòng thử lại sau',
        VALIDATION_ERROR: 'Dữ liệu không hợp lệ',
        NOT_FOUND: 'Không tìm thấy tài nguyên',
        SUCCESS: 'Thành công'
    }
};

// Route Paths
export const ROUTES = {
    AUTH: {
        ROOT: '/api/auth',
        LOGIN: '/login',
        REGISTER: '/register',
        LOGOUT: '/logout',
        FORGOT_PASSWORD: '/forgot-password',
        RESET_PASSWORD: '/reset-password',
        ME: '/me'
    },
    USERS: {
        ROOT: '/api/users',
        GET_ALL: '/',
        GET_ONE: '/:id',
        CREATE: '/',
        UPDATE: '/:id',
        DELETE: '/:id'
    },
    PAGES: {
        ROOT: '/api/pages',
        GET_ALL: '/',
        GET_BY_SLUG: '/slug/:slug',
        GET_ONE: '/:id',
        CREATE: '/',
        UPDATE: '/:id',
        DELETE: '/:id'
    },
    SERVICES: {
        ROOT: '/api/services',
        GET_ALL: '/',
        GET_ONE: '/:id',
        CREATE: '/',
        UPDATE: '/:id',
        DELETE: '/:id'
    },
    EVENTS: {
        ROOT: '/api/events',
        GET_ALL: '/',
        GET_BY_SLUG: '/slug/:slug',
        GET_ONE: '/:id',
        CREATE: '/',
        UPDATE: '/:id',
        DELETE: '/:id'
    },
    TEAM: {
        ROOT: '/api/team',
        GET_ALL: '/',
        GET_ONE: '/:id',
        CREATE: '/',
        UPDATE: '/:id',
        DELETE: '/:id'
    },
    CONTACT: {
        ROOT: '/api/contact',
        SUBMIT: '/',
        GET_ALL: '/',
        GET_ONE: '/:id',
        UPDATE: '/:id',
        DELETE: '/:id'
    }
};