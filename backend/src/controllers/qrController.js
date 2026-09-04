const qrService = require("../services/qrService");

async function generateQRCode(req, res) {
    try {
        const { shortCode } = req.params;

        const qrBuffer = await qrService.generateQRCode(shortCode);

        if (!qrBuffer) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        res.setHeader("Content-Type", "image/png");

        return res.send(qrBuffer);

    } catch (error) {
        console.error("QR Code Error:", error);

        return res.status(500).json({
            message: "Failed to generate QR code"
        });
    }
}

module.exports = {
    generateQRCode
};