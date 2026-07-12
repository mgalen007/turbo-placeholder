import axios from 'axios'
import redis from '../redis/redis.client.js'

export class AlbumsService {
    constructor() {
        this.baseUrl = "https://jsonplaceholder.typicode.com/albums"
    }

    async findAll() {
        const cacheKey = 'albums:all'

        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(this.baseUrl)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }

    async findOne(id) {
        const cacheKey = `albums:${id}`

        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(`${this.baseUrl}/${Number(id)}`)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }
}