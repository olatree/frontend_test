// import React from "react";

// // function fizzBuzz() {
// //   for (let i = 1; i <= 100; i++) {
// //     if (i % 15 === 0) console.log('FizzBuzz');
// //     else if (i % 3 === 0) console.log('Fizz');
// //     else if (i % 5 === 0) console.log('Buzz');
// //     else console.log(i);
// //   }


// const FizzBuzz = () => {
//   const values = [];

// //   for (let i = 1; i <= 100; i++) {
// //     if (i % 15 === 0) values.push("FizzBuzz");
// //     else if (i % 3 === 0) values.push("Fizz");
// //     else if (i % 5 === 0) values.push("Buzz");
// //     else values.push(i);

//     for (let i =1; i <= 100; i++) {
//         if (i % 3 === 0 && i % 5 === 0) values.push("FizzBuzz");
//         else if (i % 3 === 0) values.push("Fizz");
//         else if (i % 5 === 0) values.push("Buzz");
//         else values.push(i);
//     }

//   return (
//     <div>
//       {values.map((item, index) => (
//         <p key={index}>{item}</p>
//       ))}
//     </div>
//   );
// };

// export default FizzBuzz;

// FizzBuzz.jsx
import React from 'react'

const FizzBuzz = () => {
  const fizzBuzzArray = [];
  
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) fizzBuzzArray.push('FizzBuzz');
    else if (i % 3 === 0) fizzBuzzArray.push('Fizz');
    else if (i % 5 === 0) fizzBuzzArray.push('Buzz');
    else fizzBuzzArray.push(i);
  }
  
  return (
    <div>
      <h1>FizzBuzz (1 to 100)</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {fizzBuzzArray.map((item, index) => (
          <div 
            key={index} 
            style={{ 
              padding: '8px', 
              margin: '4px',
              backgroundColor: typeof item === 'number' ? '#f0f0f0' : 
                             item === 'Fizz' ? '#a8e6cf' :
                             item === 'Buzz' ? '#ffd3b6' : '#ffaaa5',
              borderRadius: '4px',
              minWidth: '80px',
              textAlign: 'center',
              fontWeight: 'bold'
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FizzBuzz