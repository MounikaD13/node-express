const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    age: {
        type: Number,
        required: true,
    },
    branch: {
        type: String,
        require: true,
    },
    mobileNumber: {
        type: String,
        require: true,
    },
    address: {
        type: String,
        require: true,
    }
})

module.exports = mongoose.model("Students", userSchema)