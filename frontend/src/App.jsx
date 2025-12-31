import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import { UserData } from './context/User'
import Loading from './components/Loading'
import Login from './pages/Login'
import PlayList from './pages/PlayList'
import Album from './pages/Album'
import Admin from './pages/Admin'
import Register from './pages/Register'

const App = () => {
  const { loading, user, isAuth } = UserData()

  return (
    <>
      {loading ? (<Loading />) : (<BrowserRouter>
        <Routes>
          <Route path="/" element={isAuth ? <Home /> : <Login />} />
          <Route path="/playlist" element={isAuth ? <PlayList user={user} /> : <Login />} />
          <Route path="/album/:id" element={isAuth ? <Album user={user} /> : <Login />} />
          <Route path="/admin" element={isAuth ? <Admin /> : <Login />} />
          <Route path="/login" element={isAuth ? <Home /> : <Login />} />
          <Route path="/register" element={isAuth ? <Home /> : <Register />} />
        </Routes>
      </BrowserRouter>)}
    </>
  )
}

export default App
