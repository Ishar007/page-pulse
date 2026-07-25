module.exports = (err, req, res, next) => {

    if (err.name === "ZodError") {
        return res.status(400).json({
            success: false,
            error: "Invalid URL",
            details: err.errors
        });
    }

    if (err.code === "ECONNABORTED") {
        return res.status(408).json({
            success: false,
            error: "Request Timeout"
        });
    }

    return res.status(500).json({
        success: false,
        error: err.message
    });
};