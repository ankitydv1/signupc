
import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordValid, setPasswordValid] = useState(false);

  const handleEmailChange = (e) => {
    const value = e.target.value;

    setEmail(value);

  const handlePasswordChange = (e) => {
    const value = e.target.value;

    setPassword(value);
      if (value.length > 8) {
       setPasswordValid(true);
      } else {
       setPasswordValid(false);
      }
    };

    if (
      value.length > 3 &&
      value.includes("@") &&
      value.includes(".")
    ) {
      setEmailValid(true);
    } else {
      setEmailValid(false);
    }
  };

  return (
    <div className="container">
      <div className="signup-box">
        <h1>Sign Up</h1>
        <p>Create your account</p>

        <form>
          <div className="input-group">
            <label>Email</label>

            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
            />

            {email.length > 0 && (
              <span className={emailValid ? "success" : "error"}>
                {emailValid
                  ? "All good to go"
                  : "Please enter a valid email"}
              </span>
            )}
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default App;
