import { faker } from '@faker-js/faker';
import mysql from 'mysql2';
// const express = require("express");
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: 'Sufiyan@123'
});
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(),
    
];
};
//Home Route
app.get("/",(req,res) => {
  let q = `select count(*) from user`;
  try {
  connection.query(q,(err,result)=> {
  if(err) throw err;
  let count = result[0]["count(*)"];
  res.render("home.ejs",{count});
  
});
} catch (error) {
  console.log(err);
  res.send("some error in DB");
}
 
});
//Show Route
app.get("/user",(req,res) => {
  let q = `select * from user`;
   try {
  connection.query(q,(err,users)=> {
  if(err) throw err;
 
  // res.send(result);
  res.render("showusers.ejs",{users});
  
});
} catch (error) {
  console.log(err);
  res.send("some error in DB");
}
});
//Edit Route
app.get("/user/:id/edit",(req,res)=>{
  let {id} = req.params;
  let q = `select * from user where id='${id}'`;
   try {
  connection.query(q,(err,result)=> {
  if(err) throw err;
 let user = result[0];
  // res.send(result);
  res.render("edit.ejs",{user});
  
});
} catch (error) {
  console.log(err);
  res.send("some error in DB");
}
  
  
});
//update (DB) Route
app.patch("/user/:id",(req,res)=>{
   let {id} = req.params;
   let {password:formPass,username:newUsername} = req.body;
  let q = `select * from user where id='${id}'`;
   try {
  connection.query(q,(err,result)=> {
  if(err) throw err;
 let user = result[0];
 if(formPass != user.password) {
  res.send("WRONG password")
 } else {
  let q2 = `update user set username='${newUsername}' where id='${id}'`;
  connection.query(q2,(err,result) => {
    if(err) throw err;
    res.redirect("/user");
  });
 }
  // res.send(result);
  // res.send(user);
  
});
} catch (error) {
  console.log(err);
  res.send("some error in DB");
}
  
})
app.listen("8080",()=> {
  console.log("server is listening to port 8080");
})




