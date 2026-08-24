const mongoose = require('mongoose')

if (process.argv.length<3) {
    console.log('give password as argument')
    process.exit(1)
}

const password = process.argv[2]

const url =
    `mongodb+srv://joaquinhubner42_db_user:${password}@cluster0.cfjdbhk.mongodb.net/noteApp?appName=Cluster0`

mongoose.set('strictQuery',false)

mongoose.connect(url)

//El esquema le dice a Mongoose cómo se almacenarán los objetos de nota en la base de datos.
const noteSchema = new mongoose.Schema({
    content: String,
    important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

/*Models are fancy constructors compiled from Schema definitions. An instance of a model is called a document. Models are responsible for creating and reading documents from the underlying MongoDB database.*/
const note = new Note({
    content: 'Aprendiendo MongoDB',
    important: true,
})

/*Guardar el objeto en la base de datos ocurre con el método save, que se puede proporcionar con un controlador de eventos con el método then*/

note
    .save()
    .then(result => {
        console.log('note saved!')
        //El controlador de eventos cierra la conexión de la base de datos con el comando mongoose.connection.close(). Si la conexión no se cierra, el programa nunca terminará su ejecución.
        mongoose.connection.close()
})
Note.find({}).then(result => {
    result.forEach(note => {
        console.log(note)
    })
    mongoose.connection.close()
})
/*Los objetos se recuperan de la base de datos con el método find del modelo Note. El parámetro del método es un objeto que expresa condiciones de búsqueda. Dado que el parámetro es un objeto vacío {}, obtenemos todas las notas almacenadas en la colección notes.

Las condiciones de búsqueda se adhieren a la sintaxis de consulta de búsqueda de Mongo.

Podríamos restringir nuestra búsqueda para incluir solo notas importantes de la siguiente manera:*/

/*Las bases de datos de documentos como Mongo no tienen esquema, lo que significa que la base de datos en sí no se preocupa por la estructura de los datos que se almacenan en la base de datos. Es posible almacenar documentos con campos completamente diferentes en la misma colección.

La idea detrás de Mongoose es que los datos almacenados en la base de datos reciben un esquema al nivel de la aplicación que define la forma de los documentos almacenados en una colección determinada. */