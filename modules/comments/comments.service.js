import axios from 'axios'
import redis from '../redis/redis.client.js'

export class CommentsService {
    constructor() {
        this.baseUrl = "https://jsonplaceholder.typicode.com/comments"
    }

    async findAll() {
        const cacheKey = 'comments:all'

        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(this.baseUrl)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }

    async findOne(id) {
        const cacheKey = `comments:${id}`

        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(`${this.baseUrl}/${Number(id)}`)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }
}