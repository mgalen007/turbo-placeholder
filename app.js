import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import axios from 'axios'
import usersRouter from './modules/users/users.router.js'
import albumsRouter from './modules/albums/albums.router.js'
import commentsRouter from './modules/comments/comments.router.js'
import photosRouter from './modules/photos/photos.router.js'
import postsRouter from './modules/posts/posts.router.js'
import todosRouter from './modules/todos/todos.router.js'

const app = express()

app.use(cors())
app.use(helmet())
app.use(morgan('dev'))

app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        name: 'Mock API'
    })
})

app.use('/users', usersRouter)
app.use('/albums', albumsRouter)
app.use('/comments', commentsRouter)
app.use('/photos', photosRouter)
app.use('/posts', postsRouter)
app.use('/todos', todosRouter)

export default app