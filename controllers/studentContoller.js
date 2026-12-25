
import bcrypt from 'bcrypt';
import pool from '../database/db.js';

export async function createStudent(req, res) {

    const { name, email, password } = req.body;

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Query 1: Create user
        const userResult = await client.query(
            `INSERT INTO users (name, email, password, role)
             VALUES ($1, $2, $3, $4)
             RETURNING id`,
            [name, email, hashedPassword, 'student']
        );

        // Get generated user ID
        const userId = userResult.rows[0].id;
/*
        // Query 2: Create student
        await client.query(
            `INSERT INTO students (user_id, full_name)
             VALUES ($1, $2)`,
            [userId, name]
        );*/

        // Save both records
        await client.query('COMMIT');

        return res.status(201).json({
            message: 'Student created successfully'
        });

    } catch (err) {

        await client.query('ROLLBACK');

        console.error(err);

        return res.status(500).json({
            message: 'Something went wrong'
        });

    } finally {
        client.release();
    }
}
