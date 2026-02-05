import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDoList from "./ToDoList.jsx";
import StopWatch from "./StopWatch.jsx";

function App() {

  return (
    <>
      <ToDoList />
      <StopWatch/>
    </>
  )
}
export default App
