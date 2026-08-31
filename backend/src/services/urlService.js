const pool = require("../config/db");

async function getNextId() {
    const query = `
        SELECT nextval('urls_id_seq') AS id;
    `;

    const result = await pool.query(query);

    return Number(result.rows[0].id);
}

async function createUrl(id, shortCode, originalUrl) {
    const query = `
        INSERT INTO urls (
            id,
            short_code,
            original_url
        )
        VALUES ($1, $2, $3)
        RETURNING *;
    `;

    const values = [
        id,
        shortCode,
        originalUrl
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}

module.exports = {
    getNextId,
    createUrl
};