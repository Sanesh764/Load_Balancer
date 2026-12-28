import { useState } from 'react';
import './App.css'

function App() {
  const [data,setDate]=useState(null);

  const checkServer = async ()=>{
     // Dhyan dein: yahan localhost:3001 nahi likhna hai, sirf /api/info likhna hai
    const res=await fetch("api/info");
    const result=await res.json();
    setDate(result)
  }
  const runLoadTest = async() => {
    const requests=Array.from({length:10},()=>
      fetch("/api/info").then((res)=>(res.ok?res.json():{error:res.status}))
    );
    const results=await Promise.all(requests);
    console.table(results);
  }
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Hello sanesh</h1>
      <button onClick={runLoadTest} style={{ padding: "10px 20px", fontSize: "16px" }}>send request to backend</button>

       {data && (
        <div style={{ marginTop: "20px", padding: "15px", border: "1px solid #ccc" }}>
          <p><strong>Message:</strong> {data.message}</p>
          <p><strong>Handled By Port:</strong> {data.handledByPort}</p>
          <p><strong>Your Real IP:</strong> {data.clientIp}</p>
          <p><strong>Time:</strong> {data.time}</p>
        </div>
      )}
    </div>
  )
}

export default App
