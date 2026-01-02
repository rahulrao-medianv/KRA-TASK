const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const userData = require('./database/userData')
const signup = require('./routes/signup')
const about = require('./routes/about')
const login = require('./routes/login')


dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/signup',signup)
app.use('/login',login)
app.use('/about',about)



const port = process.env.PORT || 5000

userData()

app.listen(port,async()=>{
    console.log(`server is running at http://localhost:${port}`)
})