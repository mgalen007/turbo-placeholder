import axios from 'axios'
import redis from '../redis/redis.client.js'

export class PhotosService {
    constructor() {
        this.baseUrl = "https://jsonplaceholder.typicode.com/photos"
    }

    async findAll() {
        const cacheKey = 'photos:all'
        
        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(this.baseUrl)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }

    async findOne(id) {
        const cacheKey = `photos:${id}`

        const cached = await redis.get(cacheKey)
        if (cached) return JSON.parse(cached)

        const { data } = await axios.get(`${this.baseUrl}/${Number(id)}`)
        await redis.setex(cacheKey, 100, JSON.stringify(data))

        return data
    }
}