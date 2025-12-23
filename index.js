const express = require('express')
const mongoose = require('mongoose')
const app = express()
const productRouter = require('./routes/product.route.js')
//middleware
app.use(express.json())
//routes
app.use('/api/products', productRouter)

app.get('/', (req, res) => {
    res.send('Hello Node!')
})

mongoose.connect('mongodb+srv://ahmedmo98327_db_user:B0EtLNrQuJgwGRYK@backendcrud.3exjjgy.mongodb.net/Noda-API?appName=backendcrud')
.then(() => {
    console.log('db connected')
    app.listen(3000, () => {
    console.log('server is running on port 3000')
})

}).catch(() => {
    console.log('connection failed!')
})