import React from 'react'
import Navbar from './Components/navbar'
import { Route, Routes } from 'react-router-dom'
import Home  from './Components/Home'
import Profile from './Components/Profile'
import Task from './Components/Task'
import Compeletetask from './Components/Compeletetask'
import Login from './Components/login'
import Signin from './Components/signin'




const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-tasks" element={<Task />} />
        <Route path="/completed" element={<Compeletetask />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signin" element={<Signin/>} />

      </Routes>
    </>
  )
}

export default App