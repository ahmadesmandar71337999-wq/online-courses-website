const express = require('express')
const app = express()

require('dotenv').config()
const cors = require('cors')
app.use(cors())

const mongoose = require('mongoose')
const url = process.env.MONGO_URL
//MONGODB connection
mongoose.connect(url).then(() => {
    console.log('Connected to MongoDB');
})

app.use(express.json())

//Routers
const userRoute = require('./routes/user.route')
const courseRoute = require('./routes/course.route')

//Routers handiling
app.use('/api/users', userRoute)   //localhost / =>/api/users/...
app.use('/api/courses', courseRoute)   //localhost / =>/api/courses/...

app.listen(process.env.PORT || 3000, ()=> {
    console.log('Server is running on port 3000');
})