
import { Suspense } from 'react';
import './App.css'
import BatsMan from './Player'
import LoadUsers from './Users'
const fetchUsers= async()=>{
  const res= await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {
const userdata=fetchUsers();
  return (
    <>
    <Suspense fallback={<h1>Loading data.....</h1>}>
      <LoadUsers userdata={userdata}></LoadUsers>
    </Suspense>
     <BatsMan></BatsMan>
     
      
    </>
  )
}

export default App
