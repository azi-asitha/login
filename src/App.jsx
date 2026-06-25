import React, { useState } from 'react';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';


function App  () {
  const [users,setUsers] = useState([]);
  const [page,setPage] = useState("register");
  const [loggedInUser,setLoggedInUser] = useState(null);
  return (
    <div>
      {page === "register" &&(
        <Register users={users} 
        setUsers={setUsers} 
        setPage={setPage}
        />
      )}
      {page === "login" &&(
        <Login users={users} setLoggedInUser={setLoggedInUser} setPage={setPage}/>
      )}
      {page === "dashboard" && (
        <Dashboard user={loggedInUser} setPage={setPage} setLoggedInUser={setLoggedInUser}/>
      )}
    </div>
  );
}

export default App;