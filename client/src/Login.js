import React from 'react'
import "./styles/Register.css"
import { Link } from 'react-router-dom';

export default function Login() {
  const handleClick = () => {
    window.location.href = "/register"
  }
    return (
      <div className='Login'>
        <div class="Login-container" id="Login-container">
          <div class="Login-form-container sign-in-container">
            <form action="/api/login" method='post'>
              <h1>Sign in</h1>
              <input type="username"  placeholder="Username" name="username" />
              <input type="password" placeholder="Password" name="password" />
              <a href="/">Sign in later?</a>
              <button className='Functional-button Login-button'>Sign In</button>
            </form>
          </div>
          <div class="Login-overlay-container">
            <div class="Login-overlay">
              <div class="Login-overlay-panel Login-overlay-right">
                <h1>Hello, Friend!</h1>
                <p>Enter your personal details and start journey with us</p>
                <button class="ghost Login-button" id="signUp" onClick={handleClick}>Register</button>
              </div>
            </div>
          </div>
        </div>
</div>
    )
  }

