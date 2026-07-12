import dotenv from 'dotenv'

dotenv.config()

const { PORT, REDIS_HOST, REDIS_PORT } = process.env
export { PORT, REDIS_HOST, REDIS_PORT }