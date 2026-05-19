const { Pool } = require('@neondatabase/serverless');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { id } = req.query;

    try {
        const client = await pool.connect();

        try {
            if (req.method === 'GET') {
                const result = await client.query('SELECT * FROM products WHERE id = $1', [id]);
                if (result.rows.length === 0) {
                    return res.status(404).json({ error: 'Product not found' });
                }
                res.status(200).json(result.rows[0]);
            } else if (req.method === 'PUT') {
                const { title, name, category, price, description, condition, notWorkingDetails, specs, imageBase64, image, updatedAt } = req.body;

                const result = await client.query(
                    `UPDATE products 
                     SET title = $1, name = $2, category = $3, price = $4, description = $5, condition = $6, 
                         notWorkingDetails = $7, specs = $8, imageBase64 = $9, image = $10, updatedAt = $11
                     WHERE id = $12
                     RETURNING *`,
                    [title, name, category, price, description, condition, notWorkingDetails, JSON.stringify(specs), imageBase64, image, updatedAt, id]
                );

                if (result.rows.length === 0) {
                    return res.status(404).json({ error: 'Product not found' });
                }

                res.status(200).json({ success: true, product: result.rows[0] });
            } else if (req.method === 'DELETE') {
                const result = await client.query('DELETE FROM products WHERE id = $1 RETURNING id', [id]);

                if (result.rows.length === 0) {
                    return res.status(404).json({ error: 'Product not found' });
                }

                res.status(200).json({ success: true });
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