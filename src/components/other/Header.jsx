import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {

  return (
    <div className='flex items-end justify-between pb-6'>
      <h1 className='text-2xl font-medium text-white'>Hello <br /> <span className='text-3xl font-semibold'>{props.data ? props.data.firstName : 'Admin'} 👋</span></h1>
    </div>
  )
}

export default Header