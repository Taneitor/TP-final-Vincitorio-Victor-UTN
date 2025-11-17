import { useState } from 'react'
import Sidebar from './components/sidebar/Sidebar.jsx'
import VentanaChat from './components/ventanaChat/VentanaChat.jsx'
import './App.css'


function App() {
  //lisa de los chats
  const [chats, setChats] = useState([]) 
  //id del chat seleccionado
  const [idChat, setIDChat] = useState(null)


  //crear nuevo chat
  const createChat = () => {
    const name = prompt("nombre del nuevo chat");
    if(!name || name == ""){
      window.alert("Inserta un nombre valido");
      return;
    }
    const newChat = {
      id: Date.now(),
      name: name,
      avatar: "😃",
      status: "Online",
      mensajes: []
    }
    setChats(prev => [...prev, newChat])
  }
  const addMensaje = (chatId, mensaje) => {
    setChats(prev => 
      prev.map(
        chat => chat.id === chatId 
        ? { ...chat, mensajes: [...chat.mensajes, mensaje] }
        : chat
      )
      )
  }
  const chatActual = chats.find(c => c.id === idChat)



  return (
    <>
    <div className='app-container'>
      <Sidebar
      chats = {chats}
      createChat = {createChat}
      idChat = {idChat}
      setIDChat = {setIDChat}
      />
    <VentanaChat
    chat = {chatActual}
    addMensaje = {addMensaje}
    />
    </div>
    </>
  )
}

export default App
