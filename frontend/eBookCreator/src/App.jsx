import React from 'react';
import {Routes,Route} from 'react-router-dom' ;
import ProtectedRoute from './components/auth/ProtectedRoute';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
      
    </div>
  )
}

export default App