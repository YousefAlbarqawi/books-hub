import React from 'react'
import "./styles/Register.css"
import { Link } from 'react-router-dom';

export default function Login() {
    return (
      <div className='Register'>
        <section class="wrr">
            <section id="contact">
                <div class="contact-box">
                  <div class="contact-links">
                    <h2>Login</h2>
                    <div class="links">
                      <div class="link">
                        <a href='/'><img id="img" src="https://i.postimg.cc/m2mg2Hjm/linkedin.png" alt="linkedin"/></a>
                      </div>
                      <div class="link">
                        <a href='/'><img id="img" src="https://i.postimg.cc/YCV2QBJg/github.png" alt="github"/></a>
                      </div>
                      <div class="link">
                        <a href='/'><img id="img" src="https://i.postimg.cc/W4Znvrry/codepen.png" alt="codepen"/></a>
                      </div>
                      <div class="link">
                        <a href='/'><img id="img" src="https://i.postimg.cc/NjLfyjPB/email.png" alt="email"/></a>
                      </div>
                    </div>
                  </div>
                  <div class="contact-form-wrapper">
                    <form action="/api/login" method="post" >
                      <div class="form-item">
                        <input id="input"  type="text" name="username" required />
                        <label>UserName:</label>
                      </div>
                      <div class="form-item">
                        <input id="input" type="password" name="password" required />
                        <label>Password:</label>
                      </div>
                      <button class="submit-btn">Login</button>  
                    </form>
                    <Link to="/register">Don't have an account yet? register</Link>
                  </div>
                </div>
              </section>
        </section>
      </div>
    )
  }

