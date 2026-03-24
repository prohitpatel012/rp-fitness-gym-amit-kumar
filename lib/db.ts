import { Pool } from 'pg'

declare global {
    var pool: Pool | undefined
}

const pool = global.pool || new Pool({
    connectionString : process.env.DATABASE_URL,
})

if(process.env.NODE !== 'production'){
    global.pool = pool
}

export default pool;
