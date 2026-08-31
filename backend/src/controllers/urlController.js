const urlService = require("../services/urlService");
const { encodeBase62 } = require("../utils/base62");

async function createUrl(req, res) {
    try {
        console.log("Request body:", req.body);

        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "URL is required"
            });
        }

        // Get unique ID from PostgreSQL sequence
        const id = await urlService.getNextId();

        // Convert ID to Base62
        const shortCode = encodeBase62(id);

        // Insert URL with ID + short code
        const result = await urlService.createUrl(
            id,
            shortCode,
            url
        );

        return res.status(201).json({
            message: "URL created successfully",
            data: {
                id: result.id,
                shortCode: result.short_code,
                originalUrl: result.original_url,
                createdAt: result.created_at,
                expiresAt: result.expires_at
            }
        });

    } catch (error) {
        console.error("Create URL Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    createUrl
};