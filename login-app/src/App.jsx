import "./App.css";
import Login from "./Login.jsx";
const isLoggedIn = false;

//function to check if logged in. if logged in shows hello if not gives form to log in. 

function renderCondition() {
  if (isLoggedIn === true) {
    return <h1>Hello</h1>;
  } else {
    return <Login />;
  }
}

function App() {
  return <div className="App">{renderCondition()}</div>;
}

export default App;
