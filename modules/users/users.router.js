import { Router } from 'express'
import { UsersService } from './users.service.js'

const service = new UsersService()
const usersRouter = Router()

usersRouter.get('/', async (req, res) => {
    const users = await service.findAll()

    res.json({
        success: true,
        data: users
    })
})

usersRouter.get('/:id', async (req, res) => {
    const user = await service.findOne(req.params.id)

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        })
    }

    res.json({
        success: true,
        data: user
    })
})

export default usersRouter