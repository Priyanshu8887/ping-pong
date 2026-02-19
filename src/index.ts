import {WebSocketServer} from "ws" 

const wss = new WebSocketServer({port : 8080}) 

wss.on("connection", function(socket){
    socket.send("hello") 

    socket.on("message", (e)=>{
        console.log(JSON.stringify(e.toString()));


        if(e.toString() === "ping"){
            socket.send("pong")
        }
    })
})  