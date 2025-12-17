const express = require("express")
const router = express.Router()
const User = require("../model/user")

router.post("/create", async (req, res) => {
    try {
        const { name, email, age, branch, mobileNumber, address } = req.body
        const existing = await User.findOne({ email })
        if (existing) {
            return res.status(409).json({ "message": "student already exists" })
        }
        const newUser = User({ name, email, age, branch, mobileNumber, address });
        await newUser.save();
        res.status(201).json({ "message": "student registered successfully" });
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ "message": "internal server error" })
    }
})

router.get("/all", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (err) {
        res.status(500).json({ "message": "error while fetching data" });
    }
})

router.get("/user/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Student not found' })
        }
        res.status(200).json(user)
    }
    catch (err) {
        return res.status(500).json({ message: "invalid id" })
    }
})

router.put("/user/:id", async (req, res) => {
    try {
        const { address } = req.body
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { address },
            { new: true }
        )
        if (!updatedUser) {
            return res.status(404).json({ message: "student not found" })
        }
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
})

router.delete("/user/:id", async (req, res) => {
    try {
        const deleteUser = await User.findByIdAndDelete(req.params.id)
        if (!deleteUser) {
            return res.status(404).json({ message: "student not found" })
        }
        res.status(200).json({ message: "Student details deleted successfully" });
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
})
module.exports = router 
