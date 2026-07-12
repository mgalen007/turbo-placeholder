import { Router } from 'express'
import { AlbumsService } from './albums.service.js'

const service = new AlbumsService()
const albumsRouter = Router()

albumsRouter.get('/', async (req, res) => {
    const albums = await service.findAll()

    res.json({
        success: true,
        data: albums
    })
})

albumsRouter.get('/:id', async (req, res) => {
    const album = await service.findOne(req.params.id)

    if (!album) {
        return res.status(404).json({
            success: false,
            message: 'Album not found'
        })
    }

    res.json({
        success: true,
        data: album
    })
})

export default albumsRouter