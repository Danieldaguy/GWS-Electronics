const { Pool } = require('@neondatabase/serverless');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function initDb(client) {
    await client.query(`
        CREATE TABLE IF NOT EXISTS products (
            id BIGINT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            name VARCHAR(255) NOT NULL,
            category VARCHAR(100) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            description TEXT,
            condition VARCHAR(50),
            notWorkingDetails TEXT,
            specs JSONB,
            imageBase64 TEXT,
            image TEXT,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    try {
        const client = await pool.connect();

        try {
            await initDb(client);

            if (req.method === 'GET') {
                const result = await client.query('SELECT * FROM products ORDER BY createdAt DESC');
                res.status(200).json(result.rows);
            } else if (req.method === 'POST') {
                const { id, title, name, category, price, description, condition, notWorkingDetails, specs, imageBase64, image } = req.body;

                const result = await client.query(
                    `INSERT INTO products (id, title, name, category, price, description, condition, notWorkingDetails, specs, imageBase64, image)
                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
                     RETURNING *`,
                    [id, title, name, category, price, description, condition, notWorkingDetails, JSON.stringify(specs), imageBase64, image]
                );

                res.status(201).json({ success: true, product: result.rows[0] });
            } else {
                res.status(405).json({ error: 'Method not allowed' });
            }
        } finally {
            client.release();
        }
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: error.message });
    }
};