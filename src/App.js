import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Home from './components/Home';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Chatbot from './components/Chatbot';
import SuccessStories from './components/SuccessStories';
import About from './components/About';
import Contact from './components/Contact';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Help from './components/Help';
import CareerInfo from './components/CareerInfo';
import CareerPath from './components/CareerPath';
import CareerPathDetails from './components/CareerPathDetails';
import DigitalBadgeSystem from './components/DigitalBadgeSystem';
import CourseDetails from './components/CourseDetails';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/career-info" element={<CareerInfo />} />
          <Route path="/career-path" element={<CareerPath />} />
          <Route path="/career/:id" element={<CareerPathDetails />} />
          <Route path="/badges" element={<DigitalBadgeSystem />} />
          <Route path="/course/:id" element={<CourseDetails />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
