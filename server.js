import app from './app.js'
import { PORT } from './modules/config/env.js'

const bootstrap = () => {
    const port = PORT ?? 3000
    app.listen(port, () => console.log('API listening on port', port))
}

bootstrap()