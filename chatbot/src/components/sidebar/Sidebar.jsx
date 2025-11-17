import React from 'react'
import "./sidebar.css"

const Sidebar = ( { chats, createChat, idChat, setIDChat }) => {

  return (
    <>
    <div className='sidebarDiv'>
        <button className='newChat' onClick={createChat}> + Nuevo Chat</button>
        <div className='lista-chats'>
          {chats.map(chat => (
            <div key={chat.id} 
            className ={ `chat-item ${chat.id === idChat}`}
            onClick={() => setIDChat(chat.id)}>
              <div className='avatar'> {chat.avatar} </div>
              <div className="chat-info">
                <p>{chat.name}</p>
                <p>{chat.status}</p>
              </div>
            </div>
          ))}
        </div>
    </div>
    </>
  )
}

export default Sidebar

