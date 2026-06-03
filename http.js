 const http = require('http')

 const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end('Welcome to our new page')
    }
    if(req.url === '/about'){
        res.end('its our history')
    }

    res.end(`
        <h1>Oops!!</h1>
        <p>it is not availeble</p>
        <a href="/">back to Home</a>
    `)
 })

server.listen(5000, () => {
    console.log('Server is running on http://localhost:5000')
})