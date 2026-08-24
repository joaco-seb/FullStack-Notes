const notesRouter = require('express').Router()
const Note = require('../models/note')
const User = require('../models/user')

const jwt = require('jsonwebtoken')

const getTokenFrom = request => {
    const authorization = request.get('authorization')
        if (authorization && authorization.startsWith('Bearer ')) {
            return authorization.replace('Bearer ', '')
        }
    return null
}

notesRouter.get('/', async (request, response) => {
    const notes = await Note.find({}).populate('user', {username: 1, name: 1})
    response.json(notes)
})

notesRouter.get('/:id', async (request, response, next) => {
    try{
        const note = await Note.findById(request.params.id)
        if(note){
            response.json(note)
        } else {
            response.status(404).end()
        } 
    } catch(exception) {
        next(exception)
    }
})

notesRouter.post('/', async (request, response, next) => {
    const body = request.body

    const decodedToken = jwt.verify(getTokenFrom(request), process.env.SECRET)
    if (!decodedToken.id) {
            return response.status(401).json({ error: 'token invalid' })
        }

    //se almacena todo el usuario, osea, no solo el id
    const user = await User.findById(decodedToken.id)
    const date = new Date();

    const note = new Note({
        content: body.content,
        important: body.important || false,
        //aca definimos que la nota almacena el id de sierto usuario
        user: user.id,
        date: date
    })
    
    //guarda la nota en mongo
    const savedNote = await note.save()
    //concatenamos el id de la nueva nota a el usuario
    user.notes = user.notes.concat(savedNote._id)
    //guardamos la nota
    await user.save()

    response.status(201).json(savedNote)
})

notesRouter.delete('/:id', async (request, response, next) => {
    try{
        await Note.findByIdAndDelete(request.params.id)
        response.status(204).end()
    } catch(exception) {
        next(exception)
    }
})

notesRouter.put('/:id', (request, response, next) => {
    const body = request.body

    const note = {
        content: body.content,
        important: body.important,
    }

    Note.findByIdAndUpdate(request.params.id, note, { new: true })
        .then(updatedNote => {
        response.json(updatedNote)
        })
        .catch(error => next(error))
})

module.exports = notesRouter