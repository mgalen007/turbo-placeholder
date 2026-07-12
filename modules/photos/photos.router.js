import { Router } from 'express'
import { PhotosService } from './photos.service.js'

const service = new PhotosService()
const photosRouter = Router()

photosRouter.get('/', async (req, res) => {
    const photos = await service.findAll()

    res.json({
        success: true,
        data: photos
    })
})

photosRouter.get('/:id', async (req, res) => {
    const photo = await service.findOne(req.params.id)

    if (!photo) {
        return res.status(404).json({
            success: false,
            message: 'Photo not found'
        })
    }

    res.json({
        success: true,
        data: photo
    })
})

export default photosRouter