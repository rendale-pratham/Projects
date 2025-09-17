import express from "express";
import {dirname} from "path";
import {fileURLToPath} from "url";
import bodyParser from "body-parser"
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var blogs=[];
var i=0;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({extended:true}));

function createBlog(currBlog){
    blogs[i++] = currBlog;
}

app.get("/home", (req, res)=>{
    res.render("index.ejs");
});

app.get("/view", (req, res)=>{
    res.render("view.ejs", {blogs:blogs});
});

app.get("/create", (req,res)=>{
    res.render("create.ejs");
});

app.post("/submit", (req, res)=>{
    createBlog(req.body["blog"]);
    res.render("submit.ejs");
});

app.listen(port, ()=>{
    console.log(`Sever running on port ${port}`);
});
