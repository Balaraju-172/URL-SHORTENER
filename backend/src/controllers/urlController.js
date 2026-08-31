const urlService = require("../services/urlService");

async function createUrl(req, res) {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "URL is required"
            });
        }

        const shortCode = "test123";

        const result = await urlService.createUrl(
            shortCode,
            url
        );

        res.status(201).json({
            message: "URL created successfully",
            data: result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    createUrl
};