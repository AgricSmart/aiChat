import React, { useState, useRef, useEffect } from 'react';
import { Plus, Send, Paperclip, Menu, Brain, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AI.css';

const AI = () => {
  const navigate = useNavigate();
  const [chatSessions, setChatSessions] = useState([
    {
      id: Date.now(),
      title: 'New Chat',
      messages: []
    }
  ]);
  const [currentSessionId, setCurrentSessionId] = useState(chatSessions[0].id);
  const [input, setInput] = useState('');
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inputPosition, setInputPosition] = useState('centered');
  const [isThinking, setIsThinking] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const currentSession = chatSessions.find(session => session.id === currentSessionId) || chatSessions[0];

  useEffect(() => {
    if (currentSession.messages.length > 0) {
      setInputPosition('bottom');
    } else {
      setInputPosition('centered');
    }
  }, [currentSession.messages.length]);

  const simulateAIResponse = async () => {
    setIsThinking(true);
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    if (Math.random() > 0.7) {
      setIsThinking(false);
      setIsSearching(true);
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
    }
    
    setIsThinking(false);
    setIsSearching(false);
    
    return "I've analyzed your input. This is a demo interface. In a real implementation, I would provide a detailed response based on your query.";
  };

  const handleNewChat = () => {
    const newSession = {
      id: Date.now(),
      title: 'New Chat',
      messages: []
    };
    setChatSessions([newSession, ...chatSessions]);
    setCurrentSessionId(newSession.id);
    setInput('');
    setSelectedFile(null);
    setIsThinking(false);
    setIsSearching(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() && !selectedFile) return;
    
    const userMessage = input.trim();
    const updatedSessions = chatSessions.map(session => {
      if (session.id === currentSessionId) {
        const newMessages = [...session.messages];
        
        if (selectedFile) {
          newMessages.push({
            role: 'user',
            content: `Uploaded file: ${selectedFile.name}`,
            file: URL.createObjectURL(selectedFile)
          });
        }
        
        if (userMessage) {
          newMessages.push({ role: 'user', content: userMessage });
        }

        return { 
          ...session, 
          messages: newMessages,
          title: session.title === 'New Chat' && userMessage 
            ? userMessage.slice(0, 30) + (userMessage.length > 30 ? '...' : '')
            : session.title
        };
      }
      return session;
    });
    
    setChatSessions(updatedSessions);
    setInput('');
    setSelectedFile(null);
    
    const aiResponse = await simulateAIResponse();
    
    setChatSessions(prevSessions => 
      prevSessions.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, { role: 'assistant', content: aiResponse }]
          };
        }
        return session;
      })
    );
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleExit = () => {
    navigate('/');
  };

  const navigateToHome = () => {
    navigate('/');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="cognitive-hub">
      <div className={`neural-panel ${sidebarOpen ? 'open' : 'folded'}`}>
        <div className="cortex-header">
          <div className="company-branding" onClick={navigateToHome}>
            <div className="company-logo">
              <Brain size={40} color="#9DC644" />
            </div>
            <span className="company-name">NeuroCrop</span>
          </div>
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            <Menu size={16} />
          </button>
        </div>
        
        {sidebarOpen && (
          <>
            <div className="new-chat-container">
              <button className="new-chat-button" onClick={handleNewChat}>
                <Plus size={16} />
                New Chat
              </button>
            </div>
            
            <div className="dialogue-archive">
              {chatSessions.map((session) => (
                <div 
                  key={session.id} 
                  className={`dialogue-entry ${session.id === currentSessionId ? 'current' : ''}`}
                  onClick={() => setCurrentSessionId(session.id)}
                >
                  {session.title}
                </div>
              ))}
            </div>
            
            <div className="cortex-footer">
              <button className="departure-control" onClick={handleExit}>
                Exit to Main Site
              </button>
            </div>
          </>
        )}
      </div>
      
      {!sidebarOpen && (
        <button 
          className="mobile-sidebar-toggle" 
          onClick={toggleSidebar}
        >
          <Menu size={20} />
        </button>
      )}
      
      <div className="thought-stream">
        {currentSession.messages.length > 0 ? (
          <div className="exchange-container">
            {currentSession.messages.map((message, index) => (
              <div key={index} className={`exchange-bubble ${message.role === 'assistant' ? 'synthetic' : 'organic'}`}>
                <div className="entity-sigil">
                  {message.role === 'assistant' ? (
                    <div className="synthetic-sigil"><Brain size={16} color="#9DC644" /></div>
                  ) : (
                    <div className="organic-sigil">You</div>
                  )}
                </div>
                <div className="exchange-substance">
                  {message.content}
                  {message.file && (
                    <div className="artifact-preview">
                      <img src={message.file} alt="Uploaded" />
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {(isThinking || isSearching) && (
              <div className="exchange-bubble synthetic">
                <div className="entity-sigil">
                  <div className="synthetic-sigil">AI</div>
                </div>
                <div className="exchange-substance">
                  {isThinking && (
                    <div className="thinking-indicator">
                      <div className="thinking-dots">
                        <div className="thinking-dot"></div>
                        <div className="thinking-dot"></div>
                        <div className="thinking-dot"></div>
                      </div>
                      Thinking...
                    </div>
                  )}
                  {isSearching && (
                    <div className="searching-indicator">
                      <div className="search-spinner"></div>
                      Searching knowledge base...
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="welcome-container">
            <div className="welcome-icon">
              <Brain size={48} />
            </div>
            <h1 className="welcome-title">Hey Plant Parent! 🌿 Need Advice? 🌱</h1>
            <p className="welcome-text">
              Ask questions about your crops, upload images for analysis, or get recommendations for optimal growing conditions.
            </p>
          </div>
        )}
        

<div className={`input-container ${inputPosition}`}>
  <form onSubmit={handleSubmit} className="input-module">
    <input
      type="file"
      ref={fileInputRef}
      onChange={handleFileUpload}
      accept="image/*"
      className="obscured"
    />
    <div className="input-vessel">
      <button 
        type="button" 
        className="artifact-button"
        onClick={triggerFileUpload}
      >
        <Paperclip size={20} />
      </button>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="How can I help you today?..."
      />
      <button type="submit" className="transmission-button">
        <Send size={20} />
      </button>
    </div>
  </form>
</div>
</div>
    </div>
  );
};

export default AI;