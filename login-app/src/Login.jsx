import { useState } from "react";
import Input from "./Input.jsx";

// function to make the login form using useState to keep track of the username
function Login(props) {
  // what's typed in the Username box
  const [username, setUsername] = useState("");
  // an error message, or "" when there's no error
  const [error, setError] = useState("");

  function handleChange(event) {
    setUsername(event.target.value);
  }
// used to check if the username is empty. If empty sends message to type in username
  function handleClick() {
    if (username === "") {
      console.log("No username typed");
      setError("Please type a username.");
      return;
    }
    console.log("Logging in as", username);
    setError("");
    props.onLogin(username);
  }

  return (
    <form className="form">
      <Input
        type="text"
        placeholder="Username"
        value={username}
        onChange={handleChange}
      />
      <Input type="password" placeholder="Password" />
      <button type="button" onClick={handleClick}>Login</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default Login;