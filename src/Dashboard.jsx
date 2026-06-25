import React from "react";


function Dashboard({users,setPage,setLoggedInUser}){
    const handleLogout = () =>{
    setLoggedInUser(null);
    setPage("login");
    };
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <h1>Dashboard</h1>
            <h2>Welcome,{user?.fullName}</h2>
            <p>Email:{user?.email}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
export default Dashboard;