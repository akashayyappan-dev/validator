import React from 'react'
import './Validator.css'    
const Validator = ({ onChange , text}) => {
  return (
    <div className='MainFrame'>
        <input type="text" placeholder='Enter card number' className='inputField' onChange={onChange}/>
        <p className='indicator'>
            {text}
        </p>
    </div>
  )
}

export default Validator