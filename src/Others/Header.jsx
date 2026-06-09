import React, { useState } from 'react'

const Header = (props) => {
// const username = data ? data.firstName : 'admin';

const logOutUser = () => {
  localStorage.setItem('loggedInUser', '')
  props.changeUser('')
  // window.location.reload()
}
 
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl text-white font-medium'>Hello <br /> <span className='text-3xl text-white font-semibold'>{ props.firstName } 👋 </span></h1>
      <button onClick={logOutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-smalling'>Log out</button>
    </div>
  )
}

export default Header
 