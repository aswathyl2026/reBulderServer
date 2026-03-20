const jsonServer=require('json-server')
// server creation
const server=jsonServer.create()
//srt route to jsonfiles
const router=jsonServer.router('db.json')
//create middilwware
const middilware=jsonServer.defaults()
//create server port number
const PORT=3000
//use middileware,router and port to server
server.use(middilware)
server.use(router)
//run server at given port
server.listen(PORT,()=>{
    console.log("server started");
    
})