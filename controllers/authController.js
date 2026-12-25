import pool from '../database/db.js';
import bcrypt from 'bcrypt';

export async function login(req, res) {
   try {
        const { email, password } = req.body;
        const query = 'SELECT * FROM users WHERE email = $1';
        const result = await pool.query(query, [email]);

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        return res.status(200).json({
            message: 'Login successful',
            role: user.role
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Something went wrong'
        });
    }
}
