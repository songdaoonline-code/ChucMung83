
const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const DB_PATH = path.join(__dirname, "data/messages.json");

function loadDB(){
 return JSON.parse(fs.readFileSync(DB_PATH));
}

function saveDB(db){
 fs.writeFileSync(DB_PATH, JSON.stringify(db,null,2));
}

app.get("/api/message", (req,res)=>{

 const id = req.query.id;
 const db = loadDB();

 if(db[id]){
  res.json(db[id]);
 }else{
  res.json({
   title:"Không tìm thấy lời chúc",
   message:"Link này không tồn tại.",
   from:""
  });
 }

});

app.post("/api/create",(req,res)=>{

 const {title,message,from} = req.body;

 const id = uuidv4().replace(/-/g,"").slice(0,24);

 const db = loadDB();

 db[id] = {
  title,
  message,
  from
 };

 saveDB(db);

 res.json({
  success:true,
  link:`/?id=${id}`
 });

});

app.listen(3000,()=>{
 console.log("Server running http://localhost:3000");
});
