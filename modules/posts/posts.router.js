import { Router } from 'express'
import { PostsService } from './posts.service.js'

const service = new PostsService()
const postsRouter = Router()

postsRouter.get('/', async (req, res) => {
    const posts = await service.findAll()

    res.json({
        success: true,
        data: posts
    })
})

postsRouter.get('/:id', async (req, res) => {
    const post = await service.findOne(req.params.id)

    if (!post) {
        return res.status(404).json({
            success: false,
            message: 'Post not found'
        })
    }

    res.json({
        success: true,
        data: post
    })
})

export default postsRouter