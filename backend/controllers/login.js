const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const User = require('../models/user')

loginRouter.post('/', async (request, response) => {
    const { username, password } = request.body

    //buscamos el usuario en la bbdd
    const user = await User.findOne({ username })
    const passwordCorrect = user === null
        ? false
        : await bcrypt.compare(password, user.passwordHash)

    if (!(user && passwordCorrect)) {
        return response.status(401).json({
        error: 'invalid username or password'
        })
    }

    const userForToken = {
        username: user.username,
        id: user._id,
    }

    //jwt.sign crea un token, que contiene el nombre de usuario y la id en un formato firmado digitalmente
    const token = jwt.sign(userForToken, process.env.SECRET, {expiresIn: 60*60})
    // el token expira in 60*60 segundos, eso es, en una hora

    response
        .status(200)
        .send({ token, username: user.username, name: user.name })
})

module.exports = loginRouter