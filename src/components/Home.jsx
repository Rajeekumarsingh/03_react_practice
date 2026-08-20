import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const handleClick = ()=>{
    navigate('/products')
  }
  return (
    <div>
      
        <div className='flex flex-col justify-center min-h-screen items-center'>
            <h1 className='text-lg md:text-6xl font-serif'>😶‍🌫️😶‍🌫️👻 Welcome to my shop 🤡🤖👻</h1>

            <button onClick={handleClick}
            className='bg-black/40 p-2 px-8 rounded-2xl cursor-pointer text-lg hover:bg-black transition duration-200'>View Product</button>
        </div>
        
    </div>
  )
}

export default Home
