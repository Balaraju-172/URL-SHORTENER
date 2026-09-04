const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// URL routes
app.use("/api/urls", urlRoutes);


// GET API - Redirect short URL
app.get("/api/urls/:shortCode", async (req, res) => {
    try {
        const { shortCode } = req.params;

        const result = await pool.query(
            `
            SELECT original_url
            FROM urls
            WHERE short_code = $1
            `,
            [shortCode]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        return res.redirect(302, result.rows[0].original_url);

    } catch (error) {
        console.error("Redirect URL Error:", error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.get("/api/urls/:shortCode/analytics", async (req, res) => {
    try {
        const { shortCode } = req.params;

        const query = `
            SELECT
                id,
                short_code,
                original_url,
                click_count,
                created_at
            FROM urls
            WHERE short_code = $1;
        `;

        const result = await pool.query(query, [shortCode]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        const url = result.rows[0];

        return res.status(200).json({
            message: "Analytics fetched successfully",
            data: {
                id: url.id,
                shortCode: url.short_code,
                originalUrl: url.original_url,
                clicks: url.click_count,
                createdAt: url.created_at
            }
        });

    } catch (error) {
        console.error("Analytics Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// Health check
app.get("/health", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            status: "OK",
            message: "URL Shortener API is running",
            databaseTime: result.rows[0].now
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "ERROR",
            message: "Database connection failed"
        });
    }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});