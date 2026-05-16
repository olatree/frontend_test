import React from 'react'

const ReverseString = () => {
  function reverseString(str) {
    let reversed = ''
    for (let i = str.length - 1; i >= 0; i--) {
      reversed += str[i]
    }
    return reversed
  }

  function handleReverse() {
    const input = document.getElementById('inputString').value
    const reversed = reverseString(input)
    document.getElementById('result').textContent = reversed
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Reverse String</h1>
      <input 
        id="inputString"
        type="text"
        placeholder="Enter a string"
        style={{ 
          padding: '10px', 
          fontSize: '16px', 
          width: '300px',
          marginRight: '10px'
        }}
      />
      <button 
        onClick={handleReverse}
        style={{ 
          padding: '10px 20px', 
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Reverse
      </button>
      
      <div style={{ marginTop: '20px' }}>
        <h3>Reversed String:</h3>
        <div 
          id="result"
          style={{ 
            padding: '15px', 
            backgroundColor: '#f0f0f0', 
            borderRadius: '5px',
            fontSize: '18px'
          }}
        ></div>
      </div>
    </div>
  )
}

export default ReverseString