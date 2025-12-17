require("dotenv").config()
const cors = require("cors")
const mongoose = require("mongoose")
const express = require("express")
const app = express()
const authRoutes=require("./routes/auth")

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("DB connected successfully"))
    .catch(err => console.log(err))

app.use("/api",authRoutes)

app.listen(process.env.PORT, () => {
    console.log('server connected successfully')
})