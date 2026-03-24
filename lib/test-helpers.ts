import { NextRequest, NextResponse } from 'next/server';
import pool from "@/lib/db";
import bcrypt from 'bcrypt'

/**
 * Test database connection and create test users table if needed
 */
export async function testConnection() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('✓ Database connected:', result.rows[0]);
        return true;
    } catch (error) {
        console.error('✗ Database connection failed:', error);
        return false;
    }
}

/**
 * Cleanup test data
 */
export async function cleanupTestData() {
    try {
        await pool.query('DELETE FROM users WHERE email LIKE $1', ['%test@example.com%']);
        console.log('✓ Test data cleaned up');
        return true;
    } catch (error) {
        console.error('✗ Cleanup failed:', error);
        return false;
    }
}

/**
 * Create a test user
 */
export async function createTestUser(email: string, password: string, name: string = 'Test User') {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const result = await pool.query(
            'INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        );
        
        console.log('✓ Test user created:', result.rows[0]);
        return result.rows[0];
    } catch (error) {
        console.error('✗ Failed to create test user:', error);
        return null;
    }
}

/**
 * Get user from database
 */
export async function getUserFromDb(email: string) {
    try {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows[0] || null;
    } catch (error) {
        console.error('✗ Failed to fetch user:', error);
        return null;
    }
}
