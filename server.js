const http = require("http");
const fs = require("fs/promises");
const path = require("path");
// req - request and res - response
const server = http.createServer(async (req, res) => 
{
    // console.log(req.method,req.url)
    // res.end("hi")

    // simple format 
    // if(req.url == "/home"){
    //     res.end("This is home page");
    // } else if(req.url == "/contact"){
    //     res.end("This is contact page");
    // } else if(req.url == "/about"){
    //     res.end("This is about page");
    // } else {
    //     res.statusCode = 404;
    //     res.end("Page not found");
    // }

    let filepath;
    let content_type;
    let ext_obj = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".svg": "image/svg+xml",
        ".json": "application/json"
    };

    if(req.url == "/" || req.url == "/home"){
        filepath = path.join(__dirname,"Pages","home.html");
    } else if(req.url == "/contact"){
        filepath = path.join(__dirname,"Pages","contact.html");
    } else if(req.url == "/about"){
        filepath = path.join(__dirname,"Pages","about.html");
    } else if(req.url == "/css/style.css"){
        filepath = path.join(__dirname,"public",req.url);
    } else {
        res.statusCode = 404;
        res.end("Page not found");
    }

    try{
        const data = await fs.readFile(filepath);
        let extension = path.extname(filepath);
        content_type = ext_obj[extension];
        res.writeHead(200,{"content_type": content_type})
        res.end(data);
        // if(extension == ".css"){
        //     res.writeHead(200, {"Content-Type":"text/css"});
        //     res.end(data);

        // } else {
        //     res.writeHead(200, {"Content-Type":"text/html"});
        //     res.end(data);
        // }
    } catch(error){
        if(error.code == "ENOENT"){
            res.statusCode = 404;
            res.end("Page not found");
        } else {
            res.statusCode = 500;
            res.end("Server error");
        }
    }

});

server.listen(3000, () => {
    console.log("Server is running, listening on port 3000");
})