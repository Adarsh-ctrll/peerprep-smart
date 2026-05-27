import http from "http"
import { Server } from "socket.io"
import dotenv from "dotenv"
import {v4 as uuid} from "uuid"

dotenv.config()

const server = http.createServer()

const port = process.env.PORT || 5000

const io = new Server(server, {
  cors: { origin: "*" }
})
const waitingQueuesByInterest = new Map()
const userInterestMap = new Map()

const activePairs=new Map() //[user a,user b] [user b,user a]


io.on("connection",(socket)=>{
    console.log(socket.id)

    socket.on("start",({ interest } = {})=>{
        if(!interest){
            socket.emit("waiting")
            return
        }

        userInterestMap.set(socket.id, interest)
        if(!waitingQueuesByInterest.has(interest)){
            waitingQueuesByInterest.set(interest, [])
        }

        const interestQueue = waitingQueuesByInterest.get(interest)
        let partner = null
        while(interestQueue.length > 0){
            const candidate = interestQueue.shift()
            if(io.sockets.sockets.get(candidate)){
                partner = candidate
                break
            }
        }

        if(partner){
            const roomId=uuid()

            activePairs.set(socket.id,partner)
            activePairs.set(partner,socket.id)
            socket.emit("matched",{roomId}) 
            socket.to(partner).emit("matched",{roomId})



        }else{
            if(!interestQueue.includes(socket.id)){
                interestQueue.push(socket.id)
            }
            socket.emit("waiting")
        }

    })

    socket.on("next",()=>{
        handleLeave(socket.id)
    })

    socket.on("disconnect",()=>{
        handleLeave(socket.id)
    })
    function handleLeave(id){
       const interest = userInterestMap.get(id)
       if(interest && waitingQueuesByInterest.has(interest)){
        const queue = waitingQueuesByInterest.get(interest)
        const index= queue.indexOf(id)
        if(index!==-1){
          queue.splice(index,1)
        }
        if(queue.length===0){
          waitingQueuesByInterest.delete(interest)
        }
       }
       userInterestMap.delete(id)
       const partner=activePairs.get(id)
       if(partner){
        io.to(partner).emit("partner_left")
        userInterestMap.delete(partner)
        activePairs.delete(id)
        activePairs.delete(partner)
       }
    }

})


server.listen(port, () => {
  console.log(`Server is started at ${port}`)
})