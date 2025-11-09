import react from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { auth } from '../config.js';
import { signOut } from 'firebase/auth';


function Home(){

    const navigate = useNavigate();

    function logoutuser(){
        signOut(auth).then(()=>{
            console.log("user logged out successfully");
            navigate('/Login');
        })}
    return(
        <div>
            <h2> Home Page</h2>
            <button onClick={logoutuser}>Logout</button>
        </div>
    )
}

export default Home