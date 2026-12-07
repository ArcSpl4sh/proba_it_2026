  import "./App.css";
  import SignUpPage from "./pages/sign_up/SignUp.jsx"
  import SignInPage from "./pages/sign_in/SignIn.jsx"
  import HomeSignedPage from "./pages/home/HomeSigned.jsx";
  import HomeUnsignedPage from "./pages/home/HomeUnsigned.jsx";
  import Profile from "./pages/profile/Profile.jsx";

  function App() {

    return (
      <div className="container">
        <HomeUnsignedPage />
      </div>
    );
  }

  export default App;