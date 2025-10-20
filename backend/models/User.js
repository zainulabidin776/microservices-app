import { query } from '../config/database.js'

export class User {
  static async create(firstName, lastName, email, hashedPassword) {
    const res = await query(
      'INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING id, first_name, last_name, email',
      [firstName, lastName, email, hashedPassword]
    )
    return res.rows[0]
  }

  static async findByEmail(email) {
    const res = await query('SELECT * FROM users WHERE email = $1', [email])
    return res.rows[0]
  }

  static async findById(id) {
    const res = await query('SELECT id, first_name, last_name, email FROM users WHERE id = $1', [id])
    return res.rows[0]
  }

  static async updatePassword(id, hashedPassword) {
    const res = await query(
      'UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id, email',
      [hashedPassword, id]
    )
    return res.rows[0]
  }
}

export default User