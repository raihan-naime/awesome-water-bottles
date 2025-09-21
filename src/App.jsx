
import { Suspense } from 'react';
import './App.css'
import Plants from './Component/Plants/Plants';



const plantsPromise = fetch('https://openapi.programming-hero.com/api/plants').then(res => res.json());

function App() {


  return (
    <>
    
      <Suspense fallback={<h1>Loading Plants...</h1>}>
        <Plants plantsPromise = {plantsPromise}></Plants>
      </Suspense>
      
    </>
  )
}

export default App
