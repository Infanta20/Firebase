import react from 'react'
import { createUserWithEmailAndPassword} from 'firebase/auth';
import { auth } from '../config.js';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Signup(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function signupuser(){
        createUserWithEmailAndPassword(auth, email, password).then(()=>{
            console.log("user signed up successfully");
            navigate('/Login');
        }).catch((error)=>{
            console.log(error.message);
        })
    }
    return(
        <div>
            <h2> Signup Page</h2>
             <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder="email" />
            <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />
            <button onClick={signupuser}>Signup

            </button>
        </div>
    )
}

export default Signup