import "./App.css";
import Login from "./Login.jsx";
const isLoggedIn = false;

//function to check if logged in. if logged in shows hello if not gives form to log in. 

const hour = new Date().getHours();
console.log("The hour is", hour);

function App() {
  return (
    <div className="App">
      {isLoggedIn ? <h1>Hello</h1> : <Login />}
      {hour >= 16 && <p>It's after 5. Take a break!</p>}
    </div>
  );
}
export default App;
