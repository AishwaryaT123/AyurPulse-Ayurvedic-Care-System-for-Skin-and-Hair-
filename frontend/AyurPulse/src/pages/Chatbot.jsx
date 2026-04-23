import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Send, User, Sparkles, Loader2, ArrowLeft } from 'lucide-react';
import api from '../api/axiosConfig';

const Chatbot = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: "initial_msg",
      sender: "bot",
      text: "Hello! I am your AI Ayurvedic consultant. How can I guide you on your wellness journey today?"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    const userMsg = { sender: 'user', text: userText, id: Date.now() };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await api.post('/chatbot/chat', {
        message: userText,
        prediction_id: null // Optionally retrieved from context if needed
      });

      const botMsg = { 
        sender: 'bot', 
        text: response.data.reply || "I am currently unable to answer. Please try again later.", 
        id: Date.now() + 1 
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate('/login');
      } else if (error.response?.status === 422) {
        alert("Validation Error: Please check your message and try again.");
      } else {
        alert("Something went wrong connecting to the AI consultant.");
        // Add a fallback error message in the chat
        setMessages((prev) => [...prev, { 
          sender: 'bot', 
          text: "Sorry, I am having trouble connecting to the server. Please try again later.", 
          id: Date.now() + 1,
          isError: true
        }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto w-full flex-grow flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-6 flex items-center justify-between shadow-md relative z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI Consultant</h1>
              <p className="text-emerald-50 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                Online & Ready
              </p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-grow p-6 overflow-y-auto bg-gray-50 flex flex-col gap-6" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex items-end gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center shadow-sm ${msg.sender === 'user' ? 'bg-emerald-100' : 'bg-white border border-emerald-100'}`}>
                {msg.sender === 'user' ? (
                  <User className="w-4 h-4 text-emerald-700" />
                ) : (
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[75%] px-5 py-3.5 rounded-2xl ${
                msg.sender === 'user' 
                  ? 'bg-emerald-600 text-white rounded-br-sm shadow-md shadow-emerald-200' 
                  : msg.isError 
                    ? 'bg-rose-50 text-rose-800 border border-rose-100 rounded-bl-sm'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm shadow-sm'
              }`}>
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-end gap-3 flex-row">
              <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center bg-white border border-emerald-100 shadow-sm">
                <Sparkles className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="bg-white border border-gray-100 px-5 py-4 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1.5">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
          <form 
            onSubmit={handleSendMessage}
            className="flex items-center gap-3 bg-gray-50 rounded-full border border-gray-200 p-1.5 pr-2 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-200 transition-all"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-grow bg-transparent border-none focus:outline-none px-4 py-2.5 text-gray-800 placeholder-gray-400 disabled:opacity-50"
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="w-12 h-12 flex-shrink-0 bg-emerald-600 text-white rounded-full flex items-center justify-center hover:bg-emerald-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-md shadow-emerald-200 disabled:shadow-none"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5 -ml-0.5 mt-0.5" />
              )}
            </button>
          </form>
          <div className="text-center mt-3">
             <p className="text-xs text-gray-400 font-medium tracking-wide">
               AI responses are generated by our Ayurvedic language model.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Chatbot;
