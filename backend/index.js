require('dotenv').config()
const express = require('express')
const Note = require('./models/note')

const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors())
app.use(express.static('dist'))

/*let notes = [
    {
        id: 1,
        content: "HTML is easy",
        important: true
    },
    {
        id: 2,
        content: "Browser can execute only JavaScript",
        important: false
    },
    {
        id: 3,
        content: "GET and POST are the most important methods of HTTP protocol",
        important: true
    }
    ]*/

app.get('/api/notes', (req, resp) => {
    Note.find({})
        .then(notes => {resp.json(notes)})
})

/*app.get('/api/notes/:id', (request, response) => {
    const id = Number(request.params.id)
    const note = notes.find(note => {
        console.log(note.id, typeof note.id, id, typeof id, note.id === id)
        return note.id === id
    })
    if (note) {
        response.json(note)
    } else {
        response.status(404).end()
    }
    //Esta funcion es sin mongo
})*/

app.get('/api/notes/:id', (request, response) => {
    Note.findById(request.params.id).then(note => {
        response.json(note)
    })
})

app.delete('/api/notes/:id', (request, response) => {
    Note.findByIdAndDelete(request.params.id)
        .then(() => {
            response.status(204).end()
        })
})

app.post('/api/notes', (request, response) => {
    const body = request.body

    if (body.content === undefined) {
        return response.status(400).json({ error: 'content missing' })
    }

    const note = new Note({
        content: body.content,
        important: body.important || false,
    })

    note
        .save()
        .then(savedNote => {
            response.json(savedNote)
    })
})

app.put('/api/notes/:id', (request, response) => {
    const { content, important } = request.body

    const note = {
        content,
        important,
    }

    Note.findByIdAndUpdate(
        request.params.id,
        note,
        {
            new: true,
            runValidators: true,
        }
    )
    .then(updatedNote => {
        response.json(updatedNote)
    })
})

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})