import { signInWithEmailAndPassword } from 'firebase/auth';
import react, { useEffect } from 'react'
import { auth } from '../config.js';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function Login(){

    const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const navigate = useNavigate();

        useEffect(() => {
            auth.onAuthStateChanged((user) =>{
                if(user){
                    console.log("user is logged in");
                    navigate('/Home');
                }
                else{
                    console.log("Logged out");
                }
            })
        })

         function Loginuser(){
        signInWithEmailAndPassword(auth, email, password).then(()=>{
            console.log("user Logined up successfully");
            navigate('/Home');
        }).catch((error)=>{
            console.log("Failed to login");
        })
    }
    return(
        <div>
             <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder="email" />
            <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />
            <button onClick={Loginuser}>Signup </button>
            <h2> Login Page</h2>
        </div>
    )
}

export default Login