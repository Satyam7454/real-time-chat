import React from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatmessageTime } from '../lib/utils'

const ChatContainer = ({ selectedUser , setSelectedUser}) => {

  const scrollEnd = React.useRef()

  React.useEffect(() => {
    if(scrollEnd.current) {
      scrollEnd.current.scrollIntoView({ behavior: 'smooth' }) 
    }
  }, [])
   
  return selectedUser ? (
    <div className="h-full overflow-scroll relative backdrop-blur-lg flex flex-col">

      
        <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
            <img src={selectedUser?.profilePic || assets.avatar_icon} alt="Profile" className="w-8 rounded-full" />
            <div className="flex flex-col flex-1">
            <p className="font-semibold text-white">
              {selectedUser?.fullName}
              </p>
              <span className="text-green-500 text-xs">online</span>
              </div>
              <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="Arrow" className="max-md:hidden max-w-4 cursor-pointer"/>
              <img src={assets.help_icon} alt="Help icon" className="max-md:hidden max-w-5" />
        </div>
      

     
      <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll pb-6 p-3">
        {messagesDummyData.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 justify-end ${msg.senderId !== '680f50e4f10f3cd28382ecf9' && 'flex-row-reverse' }`}>
            {msg.image ? (
              <img src={msg.image} alt="image" style={{ maxWidth: 230 }} className="border border-gray-700 rounded-lg overflow-hidden mb-8" />
            ):(
              <p style={{ maxWidth: 200 }} className={`p-2 rounded-lg md:text-sm font-light mb-8 break-all bg-violet-500/30 text-white ${msg.senderId === '680f50e4f10f3cd28382ecf9' ? 'rounded-br-none' : 'rounded-bl-none'}`}>
                {msg.text}
              </p> 
            )}
            <div className='text-center text-xs'>
                <img src={msg.senderId === '680f50e4f10f3cd28382ecf9' ? assets.avatar_icon : assets.profile_martin} alt="Profile" className="w-6 rounded-full" />
                <p className="text-gray-500">{formatmessageTime(msg.createdAt)}</p>
            </div>
            
          </div>
        ))}
         <div ref={scrollEnd}></div>
      </div>

      <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
        <div className='flex-1 flex items-center bg-gray-100/12 px-3 rounded-full'>
          <input type="text" placeholder="Send a message..." className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400'/>
          <input type="file" id="image" accept="image/png, image/jpeg" hidden className=''/>
          <label htmlFor="image" className="cursor-pointer">
            <img src={assets.gallery_icon} alt="Gallery" className="w-6 mr-2 cursor-pointer" />
            </label> 
        </div>
        <img src={assets.send_icon} alt="Send" className="w-7 cursor-pointer" />
      </div>
      
    </div>
  ) : (
    <div className="flex flex-col justify-center items-center gap-2 text-gray-500 bg-white/5">
      <img src={assets.logo_icon} alt="logo" className="max-w-16" />
      <p className="text-white text-lg font-medium">Chat anytime, anywhere</p>
    </div>
  )
}

export default ChatContainer