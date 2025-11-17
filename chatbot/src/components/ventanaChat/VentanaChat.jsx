import React from 'react'
import "./VentanaChat.css"
import { useState } from 'react'

const VentanaChat = ({chat, addMensaje}) => {

  const [inputMsg, setInputMsg] = useState("")

  if(!chat){
    return(
      <div className="ventana-chat-vacia">
        <h2>Selecciona un chat para iniziar</h2>
      </div>
    )
  }
const enviarMensaje = () => {
  if (inputMsg.trim() === "") return;

  const nuevo = {
    id: Date.now(),
    texto: inputMsg,
    autor: "yo",
    fecha: new Date().toLocaleTimeString(),
  };

  addMensaje(chat.id, nuevo);
  setInputMsg("");

  // ESPERA 2 segundos y contesta
  setTimeout(() => {
    recibirMensaje();
  }, 5000);
};


  const recibirMensaje = () => {

      const nuevo ={
      id: Date.now(),
      texto: "hola",
      autor: "otro",
      fecha: new Date().toLocaleTimeString(),
    };
    addMensaje(chat.id, nuevo);
    }
  return (
    <>
    <div className="ventana-chat">
      <div className="header">
        <span className='avatar'>{chat.avatar}</span>
      </div>
      <div className='info'>
        <h3>{chat.name}</h3>
        <p className={`status ${chat.status === "Online" ? "online" : "offline"}`}>
  {chat.status}
</p>
      </div>
      <div className="mensajes">
        {chat.mensajes.map((m)=>(
          <div key={m.id} className={`mensaje ${m.autor==="yo"? "mio" : "otro"}`}>
            <p className='autor'>{m.autor}</p>
            <p>{m.texto}</p>
            <span className='hora'>{m.fecha}</span>
          </div>
        ))}
      </div>
      <div className="input-area">
        <input type="text" className='inputTxt' placeholder='escriba su mensaje aqui' value={inputMsg} onChange={(e)=>{
          setInputMsg(e.target.value)
        }} onKeyDown={(e)=>{
          e.key==="Enter" && enviarMensaje()
        }}/>
        <button className='enviar' onClick={enviarMensaje}>Enviar</button>
      </div>
    </div>
    </>
  )
}

export default VentanaChat