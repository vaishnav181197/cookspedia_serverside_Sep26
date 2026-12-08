const jwt = require('jsonwebtoken')


const jwtMiddleware = async (req, res, next) => {
    try {
        const token = req.headers?.authorization?.split(" ")[1]
        const verified = jwt.verify(token, process.env.SECRET_KEY)
        console.log(verified)
        next()
    }
    catch(err){
        console.log(err)
        res.status(403).json(err)
    }
   
}


module.exports = jwtMiddleware