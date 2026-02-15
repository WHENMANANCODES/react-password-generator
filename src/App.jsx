import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { use } from 'react';

function App() {
  const [count, setCount] = useState(5);
  const [numbers, setNumbers] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [pass,setPass]   = useState("");
  

const inputref = useRef(null);

// useEffect Kya Hota Hai?
// Simple line:
// Jab koi cheez change ho → tab kuch kaam automatically karo.

  useEffect(()=>{
    passwordgenerator();
  },[count,numbers,characters]);
  
  const passwordgenerator = ()=>{
   let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmopqrstuvwxyz";
   let numberstr = "0123456789";
   let characterstr ="!@#$%^&*()_+-={}[]|:;<>,.?/~";
   if(numbers){
    str+=numberstr;
   } 
   if(characters){
    str+=characterstr;
   }
   let newpass = "";
   for(let i=1;i<=count;i++){
     let ranidx = Math.floor(Math.random()*str.length);
     newpass = newpass+str[ranidx];
   }
   setPass(newpass);
  }

  const copytoclipboard = ()=>{
      inputref.current.select();
      navigator.clipboard.writeText(pass);
  }
  return (
    <> 
     <h1 className='text-5xl bg-gray-500'>PASSWORD GENERATOR</h1>

     <div className= 'bg-white-50 flex justify-center items-center rounded-full h-7 border-1 mt-5 '>

     <div className='w-full'> 
      <input className='w-full border-none outline-none'type="text" placeholder="Password" value={pass} ref={inputref}  />
     </div>
     
     <div className=' flex justify-center items-centre bg-blue-600 w-18  hover:bg-black rounded-full cursor-pointer h-7  text-amber-50'>

      <button onClick={copytoclipboard}className='cursor-pointer'>COPY</button>

     </div>
    </div>

<br></br>


<div className='flex gap-7 justify-center'>
  
<div>
    <label htmlFor='pass'>Length : {count} </label>
    <input  onChange={(e)=>{
      setCount(Number(e.target.value));
    }}   type="range" min="0" max="100" id='pass' value={count}/>
</div>

<div>
  <input type="checkbox" id="terms" onChange={()=>{
          setCharacters(prev=>!prev);
  }}/>
  <label htmlFor="terms">Include characters</label>
</div>
   
<div>
  <input type="checkbox" id="term" onChange={()=>{
    setNumbers(prev=>!prev);
  }}/>
  <label htmlFor="term">Include Numbers</label>
</div>
    

</div>

    </>
  )
}

export default App;



// Notes

// useEffect Kya Hota Hai?
// Simple line:
// Jab koi cheez change ho → tab kuch kaam automatically karo.