import React from 'react'

const Popup = ({onClose}) => {
  return (
    <div className='popup-overlay'>
      <div className='popup-content'>
        <button className='close-btn' onClick={onClose}>X</button>
        <h2>Login</h2>
        <form>
          <input type="text" placeholder='Username' />
          <input type="password" placeholder='Password' />
          <button type='submit' className='submit-btn'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Popup