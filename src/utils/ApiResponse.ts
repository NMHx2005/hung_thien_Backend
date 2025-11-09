class ApiResponse {
    success: boolean;
    message?: string;
    data?: any;
    count?: number;
    statusCode: number;

    constructor(
        statusCode: number,
        data: any = null,
        message: string = '',
        count?: number
    ) {
        this.statusCode = statusCode;
        this.success = statusCode < 400;

        if (message) this.message = message;
        if (data !== null) this.data = data;
        if (count !== undefined) this.count = count;
    }

    static success(data: any = null, message: string = 'Success', statusCode: number = 200, count?: number) {
        return new ApiResponse(statusCode, data, message, count);
    }

    static error(message: string = 'Error', statusCode: number = 500, data: any = null) {
        return new ApiResponse(statusCode, data, message);
    }
}

export default ApiResponse;