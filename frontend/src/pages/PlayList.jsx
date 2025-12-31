import React, { useEffect, useState } from 'react'
import Layout from "../components/Layout"
import { SongData } from '../context/Song'
import { UserData } from '../context/User'
import { assets } from '../assets/assets'
import { FaBookmark, FaPlay } from 'react-icons/fa'

const PlayList = ({ user }) => {
  const { songs, setSelectedSong, setIsPlaying } = SongData()

  const [myPlaylist, setMyPlaylist] = useState([])

  useEffect(() => {
    if(songs && user && Array.isArray(user.playlist)) {
      const filteredSongs = songs.filter((e) => {
        user.playlist.includes(e._id.toString())
      })
      setIsPlaying(filteredSongs)
    }
  }, [songs, user])

  const onclickHander = (id) => {
    setSelectedSong(id)
    setIsPlaying(true)
  }

  const { addToPlaylist } = UserData()

  const savePlayListHandler = (id) => {
    addToPlaylist(id)
  }

  return (
    <Layout>
      <div className='flex flex-col gap-8 mt-10 md:flex-row md:items-center'>
        {myPlaylist && myPlaylist[0] ? (
          <img src={myPlaylist[0].thumbnail.url} alt='' className='w-48 rounded' />
        ) : (
          <img src="https://via.placeholder.com/250" alt='' className='w-48 rounded' />
        )}
        <div className='flex flex-col'>
          <p>Playlist</p>
          <h2 className='mb-4 text-3xl font-bold md:text-5xl'>{user.name} Playlist</h2>
          <h4>Your Favourate songs</h4>
          <p className='mt-1'>
            <img src={assets.spotify_logo} alt='' className='inline-block w-6' />
          </p>
        </div>
      </div>
      <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
        <p>
          <b className="mr-4">#</b>
        </p>
        <p>Artist</p>
        <p className="hidden sm:block">Description</p>
        <p className="text-center">Actions</p>
      </div>
      <hr />
      {myPlaylist && myPlaylist.map((e, i) => (
        <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer' key={i}>
          <p className='text-white'>
            <b className='mr-4 text-[#a7a7a7]'>{i + 1}</b>
            <img src={e.thumbnail.url} alt='' className='inline w-10 mr-5' /> {e.title}
          </p>
          <p className='text-[15px]'>{e.singer}</p>
          <p className='text-[15px] hidden sm:block'>
            {e.description.slice(0, 20)}...
          </p>
          <p className='flex items-center justify-center gap-5'>
            <p className='text-[15px] text-center' onClick={() => savePlayListHandler(e._id)}>
              <FaBookmark />
            </p>
            <p className='text-[15px] text-center' onClick={() => onclickHander(e._id)}>
              <FaPlay />
            </p>
          </p>
        </div>
      ))}
    </Layout>
  )
}

export default PlayList
