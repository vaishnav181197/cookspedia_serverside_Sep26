const users = require('../Models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


exports.userSignUp = async (req, res) => {
    const { email, username, password } = req.body
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        res.status(403).json("User Already Exists!!")
    }
    else {
        const encryptedPassword = await bcrypt.hash(password, 10)
        const newUser = await users.create({ username, email, password: encryptedPassword, picture: "" })
        res.status(201).json(newUser)
    }
}

exports.userSignIn = async (req, res) => {
    const { email, password } = req.body
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        const passwordMatch = await bcrypt.compare(password, existingUser.password)
        if (passwordMatch) {
            const token = jwt.sign({ userEmail: email }, process.env.SECRET_KEY)
            res.status(200).json({ token, user: existingUser })
        }
        else{
                    res.status(403).json("Invalid Email/Password!!")
        }
    }
    else {
        res.status(403).json("Invalid Email/Password!!")
    }
}
