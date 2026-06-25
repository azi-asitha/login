import React, { useState } from "react";

function Login({users,setLoggedInUser,setPage}){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage] = useState("");

    const handleLogin = (e) =>{
        e.preventDefault();
        console.log("Users:", users);
        const user = users.find((u)=>u.email === email && u.password === password);
        console.log("Found User:", user);
        if(user){
            setLoggedInUser(user);
            setMessage("Login Successful");
            setPage("dashboard");
        } else{
            setMessage("Invalid Email or Password");
        }
    };
    return(
        <div style={{width:"300px" ,margin:"20px"}}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}required/>
            <br /><br />
            <input type="password" placeholder="password" value={password} onChange={(e)=> setPassword(e.target.value)} required/>
            <br /><br />
            <button type="submit">Login</button>
            </form>
            <p>{message}</p>
            <button onClick={() =>setPage("register")}>Back to register</button>
        </div>
    );
}
export default Login;
