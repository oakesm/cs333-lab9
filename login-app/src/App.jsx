import { useState } from "react";
import "./App.css";
import Login from "./Login.jsx";


//function to check if logged in. if logged in shows hello if not gives form to log in. 

const hour = new Date().getHours();
console.log("The hour is", hour);

// the main function that draws the page. Uses useState to keep track of the user data
function App() {
  // isLoggedIn starts out false. setIsLoggedIn changes it and redraws the page.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  console.log("App drew the page, isLoggedIn is", isLoggedIn);
  console.log("username is ", username);

  // function to update the username to the name from login and sets isLoggedIn to true
  function handleLogin(name) {
    console.log("Login clicked");
    setUsername(name);
    setIsLoggedIn(true);
  }

  // function to log out and set isLoggedIn to false
  function handleLogout() {
    console.log("Log out clicked");
    setIsLoggedIn(false);
  }

  return (
    <div className="App">
      {isLoggedIn ? (
        <div>
          <h1>Hello, {username}!</h1>
          <button onClick={handleLogout}>Log out</button>
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
      {hour >= 17 && <p>It's after 5. Take a break!</p>}
    </div>
  );
}
export default App;
