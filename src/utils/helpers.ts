import crypto from 'crypto';

/**
 * Generate a random token
 * @returns string
 */
export const generateToken = (): string => {
    return crypto.randomBytes(20).toString('hex');
};

/**
 * Format a date to a human readable string
 * @param date Date object
 * @returns string
 */
export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
};

/**
 * Validates if a string is a valid email
 * @param email Email string to validate
 * @returns boolean
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Truncate text to a specified length
 * @param text Text to truncate
 * @param length Maximum length
 * @returns string
 */
export const truncateText = (text: string, length: number = 100): string => {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
};

/**
 * Convert plain text to HTML (simple conversion for line breaks)
 * @param text Plain text
 * @returns string HTML content
 */
export const textToHtml = (text: string): string => {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
        .replace(/\n/g, '<br>');
};

/**
 * Generate slug from string
 * @param text Text to convert to slug
 * @returns string
 */
export const createSlug = (text: string): string => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

/**
 * Get file extension from filename
 * @param filename Filename
 * @returns string
 */
export const getFileExtension = (filename: string): string => {
    return filename.split('.').pop()?.toLowerCase() || '';
};

/**
 * Check if file is an image
 * @param fileExt File extension
 * @returns boolean
 */
export const isImageFile = (fileExt: string): boolean => {
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'];
    return imageExtensions.includes(fileExt.toLowerCase());
};