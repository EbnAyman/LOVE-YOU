"use client";
import { useState } from "react";

export default function Home() {
  const [pass, setPass] = useState("");
  const correctPass = "24/9"; // غيرها براحتك

  const check = () => {
    if (pass === correctPass) {
      alert("أهلا يا قلبي ❤️");
    } else {
      alert("Wrong Password");
    }
  };

  return (
    <main style={{
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      background:"linear-gradient(135deg,#0f172a,#020617)"
    }}>
      <div style={{
        padding:40,
        borderRadius:30,
        backdropFilter:"blur(20px)",
        background:"rgba(255,255,255,0.05)",
        boxShadow:"0 0 40px rgba(255,0,200,0.2)"
      }}>
        <h1 style={{color:"white",fontSize:28}}>💜 HeartLink Premium</h1>

        <input
          type="password"
          placeholder="24/9"
          value={pass}
          onChange={(e)=>setPass(e.target.value)}
          style={{
            width:"100%",
            padding:15,
            marginTop:20,
            borderRadius:15,
            border:"none"
          }}
        />

        <button
          onClick={check}
          style={{
            width:"100%",
            padding:15,
            marginTop:20,
            borderRadius:20,
            border:"none",
            background:"linear-gradient(90deg,#ff2ea6,#7c3aed)",
            color:"white",
            fontWeight:"bold"
          }}
        >
          دخول Premium
        </button>
      </div>
    </main>
  );
}
