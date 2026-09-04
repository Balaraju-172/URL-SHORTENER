const express = require("express");
const router = express.Router();

const {
    createUrl,
    redirectUrl,
    getAnalytics
} = require("../controllers/urlController");


// POST
router.post("/", createUrl);

// GET
router.get("/:shortCode", redirectUrl);

router.get("/:shortCode/analytics", getAnalytics);
module.exports = router;