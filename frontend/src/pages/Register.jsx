import React, { useState } from 'react'
import { UserData } from '../context/User'
import { Link, useNavigate } from 'react-router-dom'
import { SongData } from '../context/Song'

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { registerUser, btnLoading } = UserData()

  const { fetchSongs, fetchAlbums } = SongData()

  const navigate = useNavigate()

  const submitHandler = (e) => {
    e.preventDefault()

    registerUser(name, email, password, navigate, fetchSongs, fetchAlbums)
  }

  return (
    <div className='flex items-center justify-center h-screen max-h-screen'>
      <div className='w-full max-w-md p-8 text-white bg-black rounded-lg shadow-lg'>
        <h2 className="mb-8 text-3xl font-semibold text-center">
          Register to Spotify
        </h2>

        <form className='mt-8' onSubmit={submitHandler}>
          <div className='mb-4'>
            <label className="block mb-1 text-sm font-medium">
              Name
            </label>
            <input type='text' placeholder='Your name' className='auth-input' value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className='mb-4'>
            <label className="block mb-1 text-sm font-medium">
              Email or username
            </label>
            <input type='email' placeholder='Email or username' className='auth-input' value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className='mb-4'>
            <label className="block mb-1 text-sm font-medium">
              Password
            </label>
            <input type='password' placeholder='******' className='auth-input' value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button disabled={btnLoading} className='auth-btn'>
            {btnLoading ? "Please wait..." : "Register"}
          </button>
        </form>

        <div className='mt-6 text-center'>
          <Link to="/login" className="text-sm text-gray-400 hover:text-gray-300">
            Have an account?
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
