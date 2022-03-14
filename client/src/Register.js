import React from 'react'
import "./styles/Register.css"
import { Link } from 'react-router-dom';

export default function Register() {
    return (
      <div className='Register'>
        <section class="wrr">
            <section id="contact">
                <div class="contact-box">
                  <div class="contact-links">
                    <h2>Register</h2>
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
                    <form action="/api/register" method="post" >
                      <div class="form-item">
                        <input id="input"  type="text" name="username" required />
                        <label>UserName:</label>
                      </div>
                      <div class="form-item">
                        <input id="input" type="email" name="email" required />
                        <label>Email:</label>
                      </div>
                      <div class="form-item">
                        <input id="input" type="password" name="password" required />
                        <label>Password:</label>
                      </div>
                      <button class="submit-btn">Register</button>  
                    </form>
                    <Link to="/login">Already have an account? sign in</Link>
                  </div>
                </div>
              </section>
        </section>
      </div>
    )
}