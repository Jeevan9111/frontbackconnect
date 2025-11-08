import { useState } from 'react'
import axios from 'axios';


function App() {
  const[name,setname]=useState('');
  const[email,setemail]=useState('');

  const handleSubmit= async (e)=>{
    e.preventDefault();
    const data={
      name,email
    }
    console.log(data);
  

 const response = await axios.post('http://localhost:8000/data',data,{
    headers:{
      'Content-Type':'application/json'
    }
  });
  console.log(response.data);
  }
  return (
    <>
      <div className='container'>
        <h1>Form</h1>
        <form onSubmit={(e)=>handleSubmit(e)}>
          <label htmlFor="Name">Name</label>
          <input type="text" placeholder='Enter your name' value={name} onChange={(e) => setname(e.target.value)} />
          <label htmlFor="Email">Email</label>
          <input type="email" placeholder='Enter your email' value={email} onChange={(e) => setemail(e.target.value)} />
          
          <button type="submit">Submit</button>
        </form>

      </div>
    </>
  )
}

export default App
