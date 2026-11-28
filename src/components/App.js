
import React, { useState } from "react";

// Child Component
function LoginForm({ isLoggedIn, onLogin }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin();
  };

  if (isLoggedIn) {
    return <h2>Login Successful!</h2>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Enter Username"
        required
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        required
      />

      <br /><br />

      <button type="submit">Login</button>
    </form>
  );
}

// Parent Component
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div>
      <LoginForm
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;
