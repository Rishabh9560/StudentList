import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './Component/Login'
import Signup from './Component/Signup'
import LandingPage from './Component/LandingPage'
import CreateStudent from './Component/CreateStudent'
import StudentList from './Component/StudentList'
import StudentView from './Component/StudentView'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
  !!localStorage.getItem('token')
);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/signup" element={<Signup />} />
        <Route 
          path="/landing" 
          element={isAuthenticated ? <LandingPage /> : <Navigate to="/" />} 
        />
        <Route 
          path="/create-student" 
          element={isAuthenticated ? <CreateStudent /> : <Navigate to="/" />} 
        />
        <Route 
          path="/student-list" 
          element={isAuthenticated ? <StudentList /> : <Navigate to="/" />} 
        />
        <Route 
          path="/student/:id" 
          element={isAuthenticated ? <StudentView /> : <Navigate to="/" />} 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App

