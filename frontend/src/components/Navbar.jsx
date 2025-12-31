import React from 'react'
import { assets } from "../assets/assets";
import { useNavigate } from 'react-router-dom'
import { UserData } from '../context/User'

const Navbar = () => {
  const navigate = useNavigate()
  const { logoutUser } = UserData()

  return (
    <>
      <div className='flex items-center justify-between w-full font-semibold'>
        <div className='flex items-center gap-2'>
          <img
            src={assets.arrow_left}
            className="w-8 p-2 bg-black cursor-pointer rounded-2xl"
            alt=""
            onClick={() => navigate(-1)}
          />
          <img
            src={assets.arrow_right}
            className="w-8 p-2 bg-black cursor-pointer rounded-2xl"
            alt=""
            onClick={() => navigate(+1)}
          />
        </div>
        <div className="flex items-center gap-4">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer">
            Explore Premium
          </p>
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer">
            Install App
          </p>
          <p
            className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl cursor-pointer"
            onClick={logoutUser}
          >
            Logout
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <p className="px-4 py-1 text-black bg-white cursor-pointer rounded-2xl">
          All
        </p>
        <p className="hidden px-4 py-1 bg-black cursor-pointer rounded-2xl md:block">
          Music
        </p>
        <p className="hidden px-4 py-1 bg-black cursor-pointer rounded-2xl md:block">
          Podcasts
        </p>
        <p onClick={() => navigate("/playlist")} className="px-4 py-1 bg-black cursor-pointer rounded-2xl">
          PlayList
        </p>
      </div>
    </>
    
  )
}

export default Navbar
