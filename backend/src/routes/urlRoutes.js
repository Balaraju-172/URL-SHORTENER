const express = require("express");
const router = express.Router();

const {
    createUrl,
    redirectUrl
} = require("../controllers/urlController");


// POST
router.post("/", createUrl);

// GET
router.get("/:shortCode", redirectUrl);


module.exports = router;