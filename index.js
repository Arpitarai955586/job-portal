const express=require('express')
const dotenv=require('dotenv')
const ConnectDB=require('./config/db')
const userRoutes=require('./routes/userRoutes')

const app= express()
dotenv.config();
ConnectDB();

app.use(express.json())
app.use('/api/users/',userRoutes)

app.use('/api/exams/',require('./routes/examRoutes'))
app.use('/api/college/', require('./routes/collegeRoutes'))
app.use('/api/course/',require('./routes/courseRouter'))
app.use('/api/blog/',require('./routes/blogRoutes'))

const PORT=8000 
app.listen(PORT ,()=>{
    console.log(`surver is running ${PORT}`)
})