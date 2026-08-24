const baseUrl = '/api/notes'

let token = null

const setToken = newToken => {
    token = `Bearer ${newToken}`
}

const getAll = () => {
    return fetch(baseUrl)
        .then(response => response.json())
}

const create = async (newObject) => {
    const config = {
        headers: {
        Authorization: token
        }
    }

    const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        ...config.headers
        },
        body: JSON.stringify(newObject)
    })

    return await response.json()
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
    setToken
}