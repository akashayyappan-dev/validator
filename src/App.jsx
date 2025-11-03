import React,{useState} from 'react'
import Validator from './components/Validator'

const App = () => {
  const [text, setText] = useState('')
  const handleChange = (e) => {
    const input = e.target.value
    const indicator = document.querySelector('.indicator')
    const sanitizedInput = input.replace(/\D/g, '')

    if (sanitizedInput.length === 0) {
      indicator.textContent = ''
      indicator.style.backgroundColor = 'transparent'
      return
    }

    let sum = 0
    let shouldDouble = false

    for (let i = sanitizedInput.length - 1; i >= 0; i--) {
      let digit = parseInt(sanitizedInput.charAt(i))

      if (shouldDouble) {
        digit *= 2
        if (digit > 9) digit -= 9
      }

      sum += digit
      shouldDouble = !shouldDouble
    }

    if (sum % 10 === 0) {
      indicator.textContent = 'Valid Card'
      indicator.style.backgroundColor = 'green'
      setText("Valid Card")
    } else {
      indicator.textContent = 'Invalid Card'
      indicator.style.backgroundColor = 'red'
      setText("Invalid Card")
    }
  }

  return (
    <>
      <Validator onChange={handleChange} text={text} />
    </>
  )
}

export default App