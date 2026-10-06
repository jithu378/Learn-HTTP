const http = require("http");
// req - request and res - response
const server = http.createServer((req, res) => 
{
    // console.log(req.method,req.url)
    // res.end("hi")

    if(req.url == "/home"){
        res.end("This is home page");
    } else if(req.url == "/contact"){
        res.end("This is contact page");
    } else if(req.url == "/about"){
        res.end("This is about page");
    } else {
        res.statusCode = 404;
        res.end("Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server is running, listening on port 3000");
})