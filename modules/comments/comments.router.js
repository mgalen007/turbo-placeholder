import { Router } from 'express'
import { CommentsService } from './comments.service.js'

const service = new CommentsService()
const commentsRouter = Router()

commentsRouter.get('/', async (req, res) => {
    const comments = await service.findAll()

    res.json({
        success: true,
        data: comments
    })
})

commentsRouter.get('/:id', async (req, res) => {
    const comment = await service.findOne(req.params.id)

    if (!comment) {
        return res.status(404).json({
            success: false,
            message: 'Comment not found'
        })
    }

    res.json({
        success: true,
        data: comment
    })
})

export default commentsRouter