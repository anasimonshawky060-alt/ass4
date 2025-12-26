//1 const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.post("/user" , (req , res)=>{
//     const {name , age , email} = req.body
//     const data = fs.readFileSync(filePath , "utf-8")
//     const users = JSON.parse(data)
// let existEmail = users.find(user => user.email == email)
// if (existEmail) {
//     res.json({message: "email exist"})
// }else {
//     const id = users.length +1 
//     users.push({ id, name ,age , email})
//    fs.writeFileSync(filePath ,JSON.stringify(users))
//     res.json({message : "User added" , users})
// }
// })
// app.listen(3000,()=>{
//     console.log("ser");    
// })


//2const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.patch('/user/:id' , (req , res)=>{
//     let {id}= req.params
// const { name , age , email} = req.body
// const data = fs.readFileSync(filePath , "utf-8")
// const users = JSON.parse(data)
// let userIndex =users.findIndex(user => user.id ==id)
// if (userIndex == -1 ){
//     res.json({message : "user not found"})
// }else{
//     let { name , email }=req.body
//     name ? users[userIndex].name = name :null
//     email ? users[userIndex].email = email :null
// fs.writeFileSync(filePath ,JSON.stringify(users))
// res.json({message :"user apdated" })
// }
// })
//  app.listen(3000,()=>{
//    console.log("ser");    
//  })

//3 const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.delete('/delete-user/:id' , (req , res)=>{
//     let {id} = req.params
// const data = fs.readFileSync(filePath , "utf-8")
// const users = JSON.parse(data)
// let userIndex =users.findIndex(user => user.id =+id)
// if (userIndex == -1 ){
//     res.json({message : "user not found"})
//     return
// }else{
//     users.splice(userIndex , 1)
// fs.writeFileSync(filePath ,JSON.stringify(users))
// res.json({message :"user deleted" })
// }
// })
//  app.listen(3000,()=>{
//    console.log("ser");    
//  })


//4
//  const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.get('/get-user-by-name' , (req , res)=>{
// let {name}= req.query
// const data = fs.readFileSync(filePath , "utf-8")
// const users = JSON.parse(data)
// let user =users.find(user => user.name ==name)
// if (!user){
//     res.json({message : "user name not found"})
// }else{
// res.json(user)
// }
// })
//  app.listen(3000,()=>{
//    console.log("ser");    
//  })


//5  const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.get('/user' , (req,res)=>{
// const data = fs.readFileSync(filePath , "utf-8")
// const users = JSON.parse(data)
// res.json(users)
// })
//  app.listen(3000,()=>{
//    console.log("ser");    
//  })

//6 const express = require('express')
// const fs =require ('fs')
// const path =require ('path')
// const app = express()
// app.use(express.json())
// const filePath = path.join(__dirname , "users.json")
// app.get('/user/filter' , (req,res)=>{
// let {minAge}=req.query
// const data = fs.readFileSync(filePath , "utf-8")
// const users = JSON.parse(data)
// const x = users.filter(user => user.age >= minAge)
// if(x.length == 0){
//   return res.json({message : "user not found"})
// }else{
//   res.json(x)
// }

// })
// app.listen(3000,()=>{
//     console.log("ser");    
//   })

const express = require('express')
const fs =require ('fs')
const path =require ('path')
const app = express()
app.use(express.json())
const filePath = path.join(__dirname , "users.json")
app.get('/user/:id' , (req,res)=>{
  let {id}=req.params
const data = fs.readFileSync(filePath , "utf-8")
const users = JSON.parse(data)
let user =users.find(user=> user.id ==id)
if (!user){
   res.json({message : "user not found"})
   return
}else{
  res.json(user)
}
})


app.get('/', (req, res) => {
  res.send(`
    <h1>My Screenshot</h1>
    <img src="/screenshot.png" alt="Screenshot" />
  `);
});

app.listen(3000, () => {
  console.log("Server");
});
