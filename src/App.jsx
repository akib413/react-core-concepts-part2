import Counter from './counter'
import Batsman from './Batsman'
import './App.css'

function App() {

  function handleClick() {
    alert('I am clicked')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5
    alert(newNum)
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>CLick Me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>CLick Me</button>
      <button onClick={handleClick3}>Click Me</button>
      <button onClick={() => alert('click 4')}>click me 3</button>
      <button onClick={() => handleAdd5(7)}>Click Add 5</button>
      {/* <button onclick="handleClick()">CLick Me</button> */}
    </>
  )
}

export default App
