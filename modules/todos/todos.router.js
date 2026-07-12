import { Router } from 'express'
import { TodosService } from './todos.service.js'

const service = new TodosService()
const todosRouter = Router()

todosRouter.get('/', async (req, res) => {
    const todos = await service.findAll()

    res.json({
        success: true,
        data: todos
    })
})

todosRouter.get('/:id', async (req, res) => {
    const todo = await service.findOne(req.params.id)

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'To-do not found'
        })
    }

    res.json({
        success: true,
        data: todo
    })
})

export default todosRouter