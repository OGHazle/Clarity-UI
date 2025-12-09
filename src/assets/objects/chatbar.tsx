// src/assets/templates/chatbar.tsx (Angepasst)
import React, { useRef, useState } from 'react';
import { ChatMessage } from './chatMassage';
import { useTheme } from '../../colors/schemes';
import { CurrentPageLoader } from './pageIndicators';
import IconPath from "../items/Logo.png"
import { useChat } from '../../context/ChatContext'; // Nutzt den neuen Hook

// Die Props werden jetzt viel weniger, da der State aus dem Context kommt
interface ChatbarProps {
  isChatVisible: boolean;
  setIsChatVisible: (visible: boolean) => void;
}

export function Chatbar({ isChatVisible, setIsChatVisible }: ChatbarProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const { secondaryTheme, mainTheme, buttonTheme, glassTheme } = useTheme();
  
  // Hole alles, was du brauchst, vom useChatLogic Hook
 const { messages, sendMessage, isLoading, uploadFileAndNotify } = useChat();

  // State für die Chat-Eingabe
  const [inputText, setInputText] = useState("");

  // ... (deine Pin- und Hover-Logik bleibt unverändert) ...
  const [isChatPinned, setIsChatPinned] = useState(isChatVisible);
  const [isHovering, setIsHovering] = useState(false);
  const isCurrentlyVisible = isChatPinned || isHovering;
  const isPreviewVisible = isCurrentlyVisible ? " transition-all transition opacity-0 translate-x-full" : "opacity-100 translate-x-0";
  
  React.useEffect(() => {
    setIsChatVisible(isCurrentlyVisible);
  }, [isCurrentlyVisible, setIsChatVisible]);

  const togglePin = () => setIsChatPinned(!isChatPinned);
  const transformClass = isCurrentlyVisible ? "translate-x-[50%]" : "translate-x-[125%]";
  const transitionClass = "ease-in-out duration-500";

  // Funktion zum Senden der Nachricht
 const handleSendMessage = () => {
    if (inputText.trim()) {
      sendMessage(inputText); // <-- heißt jetzt sendMessage statt addMessage
      setInputText('');
    }
  };
  
  // Funktion für den Datei-Upload
const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      uploadFileAndNotify(file); // <-- heißt jetzt uploadFileAndNotify
    }
    event.target.value = '';
  };

  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div 
      id="MainFrame" 
      className={`relative h-full w-full col-start-4 col-span-2 row-start-1 row-span-full flex justify-end items-center z-20 overflow-hidden transform ${transformClass} ${transitionClass}`}
      onMouseEnter={() => !isChatPinned && setIsHovering(true)} 
      onMouseLeave={() => !isChatPinned && setIsHovering(false)} 
    >
      {/* ... (dein Preview-Teil bleibt unverändert) ... */}
      <div id="ChatPreview" className={`flex ${glassTheme} ${isPreviewVisible} rounded-3xl w-32 h-62 justify-center items-center`}>
        <div id="ClarityLogoPlaceholder" className="rounded-full border-2 border-none h-20 w-20 bg-none">
          <img src={IconPath} alt="Deliverables" className="w-full h-fit aspect-square" />
        </div>
      </div>

      <div id="ChatBackdrop" className={`flex justify-center flex-wrap ${glassTheme} rounded-3xl w-8/10 h-full align-middle z-20 overflow-hidden`}>
        <button
          id="PinButton"
          className={`m-5 justify-self-start text-center items-center rounded-full aspect-square w-8 h-8 active:scale-90 ${buttonTheme} hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-200/50`}
          onClick={togglePin}
          aria-label='📌'
        >{isChatPinned ? '🔒' : '🔓'} 
        </button>
    
        <CurrentPageLoader/>
        <div className={`h-[70%] w-[80%] mx-5 overflow-y-auto ${secondaryTheme} rounded-2xl p-4 `}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          <div ref={chatEndRef} />
        </div>
        
        <form
          className={`flex items-center justify-self-center w-[90%] mb-5 rounded-3xl ${mainTheme} px-3`}
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
        >
          {/* NEU: Datei-Upload-Button */}
          <label htmlFor="file-upload" className={`cursor-pointer p-2 rounded-full ${buttonTheme} text-white mr-2 hover:bg-blue-600 active:scale-95`}>
            📄
          </label>
          <input
            id="file-upload"
            type="file"
            accept="application/pdf" // Nur PDFs erlauben
            onChange={handleFileUpload}
            style={{ display: 'none' }} // Verstecke den Input
          />

          <input
            id="chat-input"
            type="text"
            value={inputText}
            disabled={isLoading}
            onChange={e => setInputText(e.target.value)}
            placeholder={isLoading ? "Warte auf Antwort..." : "Schreib eine Nachricht..."}
            aria-label="Nachricht eingeben"
            className={`flex-1 h-10 px-4 text-sm leading-tight justify-self-center whitespace-nowrap overflow-x-auto rounded-3xl bg-white shadow-lg text-blue-950 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'focus:border-2 focus:border-amber-950'}`}
          />
          <button
            type="submit"
            id="Button"
            disabled={isLoading || !inputText.trim()}
            className={` ${buttonTheme} text-white mx- w-10 h-10 rounded-full shadow-lg transition
              ${(isLoading || !inputText.trim()) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600 active:scale-95'}`}
          >
            {isLoading ? (
              <span className="animate-spin inline-block">⏳</span> 
            ) : (
              '✔️'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}