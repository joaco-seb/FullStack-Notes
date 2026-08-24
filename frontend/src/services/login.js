const baseUrl = '/api/login'

const login = async credentials => {
    const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
        },
        //esto se hace, en axios lo hace automaticamente
        body: JSON.stringify(credentials)
    })

    const data = await response.json()

    return data
}

export default { login }