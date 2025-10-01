import React, { useState, useRef, useEffect } from 'react';
import { Box, TextField, IconButton, Paper, Typography, Container, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import SendIcon from '@mui/icons-material/Send';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';

const ChatContainer = styled(Box)(({ theme }) => ({
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f5f5f5',
}));

const ChatHeader = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#2196F3',
  color: 'white',
}));

const ChatMessages = styled(Box)(({ theme }) => ({
  flex: 1,
  overflow: 'auto',
  padding: theme.spacing(2),
}));

const MessageBubble = styled(Paper)(({ theme, isUser }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  maxWidth: '70%',
  backgroundColor: isUser ? '#2196F3' : 'white',
  color: isUser ? 'white' : 'black',
  marginLeft: isUser ? 'auto' : '0',
  marginRight: isUser ? '0' : 'auto',
}));

const InputContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'white',
}));

const ClearButton = styled(Button)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(2),
  right: theme.spacing(2),
  color: 'white',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
}));

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI("AIzaSyAogj-Vvhvv8q9bk9i8J4Dry69NkEr5usY");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

const careerKeywords = [
  'career', 'job', 'work', 'profession', 'occupation', 'employment',
  'resume', 'interview', 'skills', 'experience', 'education', 'training',
  'salary', 'industry', 'company', 'position', 'role', 'development',
  'career path', 'job search', 'workplace', 'professional', 'employment',
  'career change', 'job market', 'career growth', 'career planning',
  'career advice', 'job interview', 'career development', 'work experience',
  'career opportunities', 'job skills', 'career guidance', 'professional development'
];

const isCareerRelated = (text) => {
  const lowerText = text.toLowerCase();
  return careerKeywords.some(keyword => lowerText.includes(keyword));
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { 
      text: "Hello! I'm NextStep Advisor, your career guidance assistant. 🎓\n\nI help with career paths, job opportunities, skill development, and educational choices.\n\nFeel free to ask me about career-related topics!", 
      isUser: false 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Predefined responses for chatbot-related queries
    if (lowerMessage.includes('tell about yourself') || lowerMessage.includes('who are you')) {
      return (
        "I am **NextStep Advisor**, your career guidance assistant. 🎓\n\n" +
        "I help with career paths, job opportunities, skill development, and educational choices.\n\n" +
        "Feel free to ask me about career-related topics!"
      );
    }
    if (lowerMessage.includes('what can you do') || lowerMessage.includes('what are your functions')) {
      return (
        "I specialize in career guidance! Here's what I can help with:\n\n" +
        "- 📌 **Career Advice**: Find the best career paths based on your skills.\n" +
        "- 🎓 **Education Guidance**: Suggest courses or degrees to enhance your career.\n" +
        "- 🔍 **Job Opportunities**: Provide insights on trending jobs and industries.\n" +
        "- 🚀 **Skill Development**: Recommend skills and certifications to improve your chances.\n\n" +
        "Ask me anything related to career growth!"
      );
    }

    // Define a strict career-focused prompt
    const careerPrompt = `
      You are NextStep Advisor, a career guidance assistant. You can answer questions about:
      - Career paths
      - Job opportunities
      - Skill development
      - Educational choices

      If the user's question is unrelated to careers, politely respond with: 
      "I'm here to assist with career guidance. Please ask a career-related question."

      User's question: "${userMessage}"
      
      Assistant:
    `;

    try {
      const result = await model.generateContent(careerPrompt);
      const response = await result.response;
      const responseText = response.text();
      
      // Check if the response is valid
      if (!responseText || responseText.trim() === '') {
        return "I'm here to assist with career guidance. Please ask a career-related question.";
      }
      
      return responseText;
    } catch (error) {
      console.error('Error generating response:', error);
      return "Sorry, there was an error processing your request. Please try again.";
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getResponse(userMessage);
      setMessages(prev => [...prev, { text: response, isUser: false }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        text: "Sorry, there was an error processing your request. Please try again.", 
        isUser: false 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([
      { 
        text: "Hello! I'm NextStep Advisor, your career guidance assistant. 🎓\n\nI help with career paths, job opportunities, skill development, and educational choices.\n\nFeel free to ask me about career-related topics!", 
        isUser: false 
      }
    ]);
  };

  return (
    <ChatContainer>
      <ChatHeader elevation={3}>
        <IconButton 
          color="inherit" 
          onClick={() => navigate('/dashboard')}
          sx={{ mr: 2 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6">NextStep Advisor - Your Career Guide</Typography>
        <ClearButton
          startIcon={<DeleteIcon />}
          onClick={handleClearChat}
        >
          Clear Chat
        </ClearButton>
      </ChatHeader>

      <ChatMessages>
        {messages.map((message, index) => (
          <MessageBubble key={index} isUser={message.isUser}>
            <Typography 
              component="div" 
              sx={{ 
                whiteSpace: 'pre-wrap',
                '& strong': { fontWeight: 600 }
              }}
            >
              {message.text}
            </Typography>
          </MessageBubble>
        ))}
        <div ref={messagesEndRef} />
      </ChatMessages>

      <InputContainer elevation={3}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Ask about career guidance..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          sx={{ mr: 1 }}
        />
        <IconButton 
          color="primary" 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
        >
          <SendIcon />
        </IconButton>
      </InputContainer>
    </ChatContainer>
  );
};

export default Chatbot; 