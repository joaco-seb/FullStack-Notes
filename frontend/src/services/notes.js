const baseUrl = 'http://localhost:3001/api/notes'

const getAll = () => {
    return fetch(baseUrl)
        .then(response => response.json())
}

const create = (newObject) => {
    return fetch(baseUrl, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(newObject),
    })
        .then(response => response.json())
}

const update = (id, newObject) => {
    return fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(newObject),
    })
        .then(response => response.json())
}

export default {
    getAll,
    create,
    update,
}