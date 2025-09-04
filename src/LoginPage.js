import React, {useState} from "react";
import  './App.css';

function LoginPage(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, Setmessage] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();

    if (!username || !password){

        Setmessage("Both fields are required");

        return;
    }

    if (username === "user" && password === "password") {

        Setmessage("Welcome, user");
    } else {
        Setmessage("Invalid username or password");
    }
};

const isLoggedIn = message === "Welcome, user" ;


return (

    <div >

        <h2>Login Page</h2>

        {isLoggedIn ? (
            // show only welcome message after login
            <p>{message}</p>
        ) : (
            <>

        <form onSubmit = {handleSubmit}>
            <div>
            <label  htmlFor = "username">Username:</label>
            <input
            type = "text"
            id = "username"
            value = {username}
            placeholder="username"
            onChange = {(e) => setUsername(e.target.value)}
            required
            />
            </div>

            <div>

            <label htmlFor = "password">Password:</label>
            <input
            type = "password"
            id = "password"
            value = {password}
            placeholder="password"
            onChange = {(e) => setPassword(e.target.value)}
            required
            />
            </div>

            <button type ="submit">Submit</button>

        </form>
        {message && (<p style={{ color: message.includes("Welcome") ? "green" : "red" }}>{message}</p>)}
          </>
        )}

    </div>
);

}

export default LoginPage;