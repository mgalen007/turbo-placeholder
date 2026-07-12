import Redis from 'ioredis'
import { REDIS_HOST, REDIS_PORT } from '../config/env.js'

const redis = new Redis({
    host: REDIS_HOST ?? '127.0.0.1',
    port: Number(REDIS_PORT) ?? 6379
})

redis.on('connect', () => console.log('Redis connected!'))
redis.on('error', (err) => console.error('Redis error:', err))

export default redis