import { useState } from "react";
import "./App.css";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import SignInPage from "./pages/sign_in/SignIn.jsx"

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <SignInPage />
    </div>
  );
}

export default App;
