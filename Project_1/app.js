const express = require("express")
const connect_Db = require('./config/db')
const app = express()
const path= require('path')
const userModel = require('./models/user')
const dotenv = require('dotenv')


dotenv.config()
connect_Db()

 app.set("view engine","ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))



app.get('/',(req,res)=>{
     res.render('index')
     
})

app.get('/read',async (req,res)=>{
     let allusers = await userModel.find()
     res.render('read',{users:allusers})
})
 

app.post('/create',async (req,res)=>{

     let {name,email,image} = req.body

    let createdUser = await  userModel.create({
          name: name,
          email: email,
          image: image
     })
     res.redirect('/read')
})

app.get('/delete/:id',async (req, res)=>{
     await userModel.findOneAndDelete({_id : req.params.id})
     res.redirect('/read')
})

app.get('/edit/:id',async (req,res)=>{
    let User = await userModel.findOne({_id: req.params.id})
    res.render('edit',{User})
})

app.post('/edit/:id', async (req,res)=>{
  const undatedCard= await userModel.findByIdAndUpdate(
     req.params.id,
     {
         name: req.body.name,
         email: req.body.email,
         image: req.body.image
     },
     {new: true}
  )
  res.redirect('/read')
})

app.listen(3000)