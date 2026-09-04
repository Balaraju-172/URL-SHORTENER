const pool = require("../config/db");
const QRCode = require("qrcode");

async function generateQRCode(shortCode) {

    // Get URL from database
    const query = `
        SELECT original_url
        FROM urls
        WHERE short_code = $1;
    `;

    const result = await pool.query(query, [shortCode]);

    if (result.rows.length === 0) {
        return null;
    }

    // URL that QR should contain
    const shortUrl = `http://localhost:5000/api/urls/${shortCode}`;

    // Generate QR image
    const qrBuffer = await QRCode.toBuffer(shortUrl);

    return qrBuffer;
}

module.exports = {
    generateQRCode
};