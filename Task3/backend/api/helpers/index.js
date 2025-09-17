// Response formatter helper
export const formatResponse = (success, message, data = null, meta = null) => {
    const response = {
        success,
        message,
        timestamp: new Date().toISOString()
    };

    if (data !== null) {
        response.data = data;
    }

    if (meta !== null) {
        response.meta = meta;
    }

    return response;
};

// Pagination helper
export const getPaginationMeta = (page, limit, total) => {
    const totalPages = Math.ceil(total / limit);

    return {
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: parseInt(total),
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
            nextPage: page < totalPages ? page + 1 : null,
            prevPage: page > 1 ? page - 1 : null
        }
    };
};

// Error message formatter
export const formatError = (message, details = null, code = null) => {
    const error = {
        message,
        timestamp: new Date().toISOString()
    };

    if (details) error.details = details;
    if (code) error.code = code;

    return error;
};


// Generate random string
export const generateRandomString = (length = 10) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};


// Clean string (remove extra spaces, special characters)
export const cleanString = (str) => {
    return str.replace(/\s+/g, ' ').trim();
};

