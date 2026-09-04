const pool = require("../config/db");

async function getNextId() {
    const query = `
        SELECT nextval('urls_id_seq') AS id;
    `;

    const result = await pool.query(query);

    return Number(result.rows[0].id);
}

async function createUrl(id, shortCode, originalUrl, expiresAt) {
    const query = `
        INSERT INTO urls (
            id,
            short_code,
            original_url,
            expires_at
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const values = [
        id,
        shortCode,
        originalUrl,
        expiresAt
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}

// NEW
async function getOriginalUrl(shortCode) {
    const query = `
        SELECT original_url, expires_at
        FROM urls
        WHERE short_code = $1;
    `;

    const result = await pool.query(query, [shortCode]);

    if (result.rows.length === 0) {
        return null;
    }

    return result.rows[0].original_url;
}

async function incrementClickCount(shortCode) {
     const query = `
        UPDATE urls
        SET 
            click_count = click_count + 1,
            last_clicked_at = NOW()
        WHERE short_code = $1
        RETURNING click_count, last_clicked_at;
    `;

    const result = await pool.query(query, [shortCode]);

    return result.rows[0];
}

async function getUrlAnalytics(shortCode) {
    const query = `
        SELECT
            id,
            short_code,
            original_url,
            click_count,
            created_at,
            expires_at,
            last_clicked_at
        FROM urls
        WHERE short_code = $1;
    `;

    const result = await pool.query(query, [shortCode]);

    if (result.rows.length === 0) {
        return null;
    }

    return result.rows[0];
}

async function checkShortCodeExists(shortCode) {
    const query = `
        SELECT 1
        FROM urls
        WHERE short_code = $1
        LIMIT 1;
    `;

    const result = await pool.query(query, [shortCode]);

    return result.rows.length > 0;
}

module.exports = {
    getNextId,
    createUrl,
    getOriginalUrl,
    incrementClickCount,
    getUrlAnalytics,
    checkShortCodeExists
};