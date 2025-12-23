const express = require('express')
const mongoose = require('mongoose')
const app = express()
const productRouter = require('./routes/product.route.js')
require('dotenv').config()
//middleware
app.use(express.json())
//routes
app.use('/api/products', productRouter)

app.get('/', (req, res) => {
    res.send('Hello Node!')
})

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('db connected')
    app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`)
})

}).catch(() => {
    console.log('connection failed!')
})