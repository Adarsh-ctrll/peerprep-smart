'use client'
import Navbar from '../components/Navbar'
import {AnimatePresence, motion} from 'motion/react'
import {Compass, Globe, Loader2, MessageCircle, Shuffle, Sparkle, Video, Zap} from 'lucide-react'
import Footer from '../components/Footer';
import { io } from 'socket.io-client';
import { useEffect, useState } from 'react';
import VideoRoom from '@/components/VideoRoom';

const socket=io(process.env.NEXT_PUBLIC_SOCKET_URL,{
  transports:["websocket"]
})

export default function Home() {
  const [status,setStatus]=useState("idle")
  const [roomId,setRoomId]=useState("")
  const [selectedInterest, setSelectedInterest] = useState("")
  const [interestError, setInterestError] = useState("")
  const interests = [
    "DSA",
    "Frontend",
    "ML",
    "English Speaking",
    "Interview Prep",
  ]



  const startChat=()=>{
    if(!selectedInterest){
      setInterestError("Please select one interest before starting.")
      return
    }
    setInterestError("")
    socket.emit("start",{interest:selectedInterest})
    setStatus("waiting")
  }
    const next=()=>{
    socket.emit("next")
    window.location.reload()
  }

  useEffect(()=>{
    socket.on("matched",({roomId})=>{
      setRoomId(roomId)
      setStatus("chatting")

    })
    socket.on("waiting",()=>{
      setStatus("waiting")

    })
        socket.on("partner_left",()=>{
    window.location.reload()

    })



    return ()=>{socket.off()
    }
   
  },[])


  const waitingMessage = selectedInterest
    ? `Matching you with a ${selectedInterest} peer...`
    : "Finding the perfect peer for you..."


  return (
    <>
      <Navbar show={status!=="chatting"}/>

      <main className='relative min-h-screen w-full bg-gradient-to-br from-black via-zinc-900 to-black text-white overflow-hidden'>
        
        <div className='absolute -top-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl' />

        <div className='absolute top-1/3 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl' />
        <AnimatePresence>
        {status==="idle" &&         <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{opacity: 0, y: 40}}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
        >

          <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
            <Sparkle size={32} />
          </div>

          <div className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            PeerPrep
          </div>
          <p className='text-zinc-400 max-w-md mb-8 text-sm sm:text-base'>Interest-based video networking for students.
Prepare for interviews, practice speaking, and connect with peers.
          </p>
          <div className="mb-6 flex flex-wrap justify-center gap-2 max-w-xl">
            {interests.map((interest) => (
              <motion.button
                key={interest}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSelectedInterest(interest)
                  setInterestError("")
                }}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                  selectedInterest === interest
                    ? "bg-white text-black border-white"
                    : "bg-white/5 text-zinc-300 border-white/10"
                }`}
              >
                {interest}
              </motion.button>
            ))}
          </div>
          <motion.button
          whileHover={{scale:1.09}}
          whileTap={{scale:0.97}}
          className='flex items-center gap-3 px-8 py-9 rounded-2xl bg-gradient-to-r from-white to-zinc-200 text-black font-semibold text-lg shadow-xl'
          onClick={startChat}
          >
            <Video/> Connect with a Peer
          </motion.button>
          {interestError && (
            <p className="mt-3 text-sm text-red-400">{interestError}</p>
          )}

         </motion.div> }

         {status==="waiting" && <motion.div
         initial={{opacity:0}}
         animate={{opacity:1}}
         exit={{opacity:0}}
         transition={{duration:0.7 }}
         className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-6"         
         >
          <motion.div
          animate={{rotate:360}}
          transition={{repeat:Infinity,ease:"linear",duration:1.1}}
          >
            <Loader2 size={56} />
          </motion.div>
          <motion.p
          animate={{opacity:[0.4,1,0.4]}}
          transition={{repeat:Infinity,ease:"linear",duration:1.1}}
          className="text-lg sm:text-xl text-zinc-400"


          >{waitingMessage}</motion.p>

          </motion.div>}

        {status==='chatting' && roomId && (
          <motion.div 
                   initial={{opacity:0}}
         animate={{opacity:1}}
         exit={{opacity:0}}
         transition={{duration:0.7 }}
         className='fixed inset-0 flex flex-col bg-black z-20'
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-black/60 backdrop-blur border-b border-white/10">
            <div className="flex items-center gap-2 text-zinc-400 text-sm" >
              <Globe size={16}/>
              PeerPrep | Connected

            </div>
            <motion.button
            whileHover={{scale:1.05}}
            whileTap={{scale:0.95}}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white font-medium"
            onClick={next}
            >
              <Shuffle size={16}/>
              Next
            </motion.button>


            </div>

            <div className="flex items-center justify-center px-4 py-2 bg-black/40 backdrop-blur border-b border-white/10 text-sm">
              {selectedInterest && (
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-zinc-300">
                  Matched for: {selectedInterest}
                </span>
              )}
            </div>

            <div className='flex-1 relative'>
            <VideoRoom roomId={roomId}/>
            </div>
          </motion.div>

        )}


         </AnimatePresence>



      </main>
      <Footer/>

    </>
  );
}