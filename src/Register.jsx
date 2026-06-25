import { useState } from "react";

function Register({users,setUsers,setPage}){
    const [formData,setFormData] = useState({fullName:"",email:"",password:"",confirmPassword:"",});
    const [message,setMessage] = useState("");
    const handleChange = (e) =>{
        const{name,value} = e.target;
        setFormData({...formData,[name]:value,});
    };
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(formData.password !== formData.confirmPassword){
          setMessage("Passwords do not match!");
          return;
        }
        const newUser ={
            fullName: formData.fullName,
            email:formData.email,
            password:formData.password,
        };
        setUsers([...users,newUser]);
        setMessage("Registration Successfull!");
        setFormData({
            fullName:"",
            email:"",
            password:"",
            confirmPassword:"",
        });
    };
    return(
      <div style={{width:"300px",margin:"20px auto"}}>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required/>
                <br /> <br />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required/>
                <br /> <br />
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required/>
                <br /> <br />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required/>
<br /><br />
                <button type="submit">Register</button>
            </form>
            {message && <p>{message}</p>}
            <button onClick={() => setPage("login")}>Go To Login</button>
            <h3>Registered Users</h3>
            <ul>
                {users.map((user,index)=>(
                    <li key={index}>{user.fullName} - {user.email}</li>
                ))}
            </ul>
        </div>
    );
}
export default Register;