import { useState } from "react";
import "./App.css";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import SignInPage from "./pages/sign_in/SignIn.jsx"
import ForgotPassword from "./pages/sign_in/forgot_password/ForgotPassword.jsx"

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <ForgotPassword />
    </div>
  );
}

export default App;
