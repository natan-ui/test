const http = require('http')


const server = http.createServer((req,res) => {
    
    if(req.url === '/'){
        res.end('Hello to our homepage ')
    }
    if(req.url === '/about'){
        res.end("edhcwecjhbbjhcd")
    }
    res.end(`
        <h1>OOPS!</h1>`)
})


server.listen(5000)