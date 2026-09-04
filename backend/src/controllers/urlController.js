const urlService = require("../services/urlService");
const { encodeBase62 } = require("../utils/base62");

async function createUrl(req, res) {
    try {
        console.log("Request body:", req.body);

        const { url,customCode, expiresAt } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "URL is required"
            });
        }

               let id;
        let shortCode;

        // ==============================
        // CUSTOM SHORT CODE
        // ==============================
        if (customCode) {

            // Check if custom code already exists
            const existing = await urlService.checkShortCodeExists(customCode);

            if (existing) {
                return res.status(409).json({
                    message: "Custom short code already exists"
                });
            }

            // Generate ID for database
            id = await urlService.getNextId();

            // Use user's custom code
            shortCode = customCode;

        } 
        // ==============================
        // AUTOMATIC SHORT CODE
        // ==============================
        else {

            id = await urlService.getNextId();

            // Generate Base62 code
            shortCode = encodeBase62(id);
        }
        // Get unique ID from PostgreSQL sequence
        
         const exists = await urlService.checkShortCodeExists(shortCode);

        if (exists) {
            return res.status(409).json({
                message: "Short code already exists"
            });
        }

        // Insert URL with ID + short code
        const result = await urlService.createUrl(
            id,
            shortCode,
            url,
            expiresAt || null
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


// GET redirect API
const redirectUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const originalUrl = await urlService.getOriginalUrl(shortCode);

        if (!originalUrl) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

         if (
            originalUrl.expires_at &&
            new Date(originalUrl.expires_at) <= new Date()
        ) {
            return res.status(410).json({
                message: "Short URL has expired"
            });
        }


        await urlService.incrementClickCount(shortCode);
        return res.redirect(302, originalUrl);

    } catch (error) {
        console.error("Redirect URL Error:", error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};

async function getAnalytics(req, res) {
    try {
        const { shortCode } = req.params;

        const analytics = await urlService.getUrlAnalytics(shortCode);

        if (!analytics) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        return res.status(200).json({
            message: "Analytics fetched successfully",
            data: {
                id: analytics.id,
                shortCode: analytics.short_code,
                originalUrl: analytics.original_url,
                clicks: analytics.click_count,
                createdAt: analytics.created_at,
                expiresAt: analytics.expires_at,
                lastClickedAt: analytics.last_clicked_at
            }
        });

    } catch (error) {
        console.error("Analytics Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


module.exports = {
    createUrl,
    redirectUrl,
    getAnalytics
};