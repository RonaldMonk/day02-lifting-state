import './App.css'
import {useState} from 'react'
import InputComponent from './components/InputComponent'
import ShowInput from './components/ShowInput'
import CounterAddOne from './components/CounterAddOne';
import CounterMinusOne from './components/CounterMinusOne';
function App() {
  const [count, setCount] = useState(0);
  const addCount = () => setCount(count+1)
  const minusCount = () => setCount(count-1)
  
  const [textboxContent, setTextboxContent] = useState("");
  const handleChange = (e) => {
    setTextboxContent(e.target.value);
  }
  return (
    <>
      <InputComponent
      handleChange={handleChange}
      textboxContent={textboxContent} />
      <ShowInput textboxContent={textboxContent} /> 
      <CounterAddOne addCount={addCount}/>
      <CounterMinusOne minusCount={minusCount}/>

      <div>{count}</div>
    </>
  )
}


export default App
