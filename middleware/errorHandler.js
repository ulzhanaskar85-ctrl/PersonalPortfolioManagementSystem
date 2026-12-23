const errorHandler = (err, req, res, next) => {
    let statusCode = err.status || 500;

    // Handle malformed JSON
    if (err instanceof SyntaxError && err.status === 400) {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? 'Internal Server Error'
            : err.message
    });
};

module.exports = errorHandler;
