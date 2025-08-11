const express=require("express")
const path=require("path")
const fs=require("fs")
const app =express()
app.use(express.json())
PORT=4000
const filepath=path.resolve("data.json")
console.log(filepath)
const readfile_data=()=>{
    const data=JSON.parse(fs.readFileSync(filepath,"utf-8"))
    return data ||[]
}
const writefile_data=(data)=>{
    fs.writeFileSync(filepath,JSON.stringify(data))
}
app.get("/users",(req,res)=>{
    res.send(readfile_data())
  

    
})
app.post("/register",(req,res)=>{
let body=req.body
const data=readfile_data()
const id=Date.now()
data.push({id,...body})
writefile_data(data)
res.json(data)
})
app.post("/login",(req,res)=>{
   let body= req.body
   const data=readfile_data()
   const match_data=data.find(user=>user.name==body.name && user.email ==body.email && user.age==body.age)
   if(match_data){
    res.json({massage:"succefully",status:"active"})

   }
   else{
  res.send("user not found")
   }
   })
   app.put("/users/:id",(req,res)=>{
    let body=req.body
    const id=req.params.id
    const data=readfile_data()
    const match_index=data.findIndex(user=>user.id==id)
    data[match_index]={id,...body}
    writefile_data(data)
    res.json(data[match_index])
   })
   app.patch("/users/:id",(req,res)=>{
    const body=req.body
    const id =req.params.id
    const data=readfile_data()
    const match_data=data.findIndex(user=>user.id==id)
    data[match_data]={...data[match_data],...body}
    writefile_data(data)
    res.json(data[match_data])
   })
app.delete("/users/:id",(req,res)=>{
    const id=req.params.id
    const data=readfile_data()
    const filterdata=data.filter(user=>user.id !=id)
    writefile_data(filterdata)
    
    res.json(filterdata)
})
app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`)
})