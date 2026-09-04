const express = require("express");
const router = express.Router();

const {
    createUrl,
    redirectUrl,
    getAnalytics
} = require("../controllers/urlController");

const {
    generateQRCode
} = require("../controllers/qrController");

// POST
router.post("/", createUrl);

router.get("/:shortCode/qr", generateQRCode);

// GET
router.get("/:shortCode", redirectUrl);

router.get("/:shortCode/analytics", getAnalytics);
module.exports = router;