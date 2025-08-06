import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';
import {
  FaUser,
  FaLock,
  FaFacebookF,
  FaTwitter,
  FaGithub,
  FaGoogle,
  FaEye,
  FaEyeSlash,
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function SignIn() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();

    if (!email || !password || !selectedRole) {
      toast.error("Please fill all fields and select a role");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signin", {
        email,
        password,
        role: selectedRole,
      });

      toast.success(`${selectedRole} Login successful!`);
      localStorage.setItem("user", JSON.stringify(res.data));

      setEmail("");
      setPassword("");
      setSelectedRole("");

      setTimeout(() => {
        navigate('/home');
      }, 2000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  const handleDemoSocialClick = (platform) => {
    if (!selectedRole) {
      toast.warning('Please select a role (Admin or Driver) first!');
    } else {
      toast.success(`${selectedRole.toUpperCase()} login via ${platform} (Demo Only)`);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="signin-background">
        <div className="signin-top">
          <div className="signin-logo"></div>
          <h1>SCAN 2 RIDE</h1>
        </div>

        <div className="signin-down">
          <div className="signin-left">
            <h2>Sign In</h2>
            <p>Enter your credentials to login</p>

            <select
              className="signin-role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="driver">Driver</option>
            </select>

            <form onSubmit={handleSignIn}>
              <div className="input-icon-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-icon-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div
                  className="eye-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>

              <div className="auth-options">
                <label>
                  <input type="checkbox" /> Remember Me
                </label>
                <span
                  className="forgot-password"
                  onClick={() => navigate('/forgotpassword')}
                >
                  Forgot Password?
                </span>
              </div>

              <button className="auth-btn" type="submit">
                Sign In
              </button>
            </form>

            <div className="social-text">Or sign in with</div>

            <div className="social-icons">
              <div className="social-icon google" onClick={() => handleDemoSocialClick("Google")}><FaGoogle /></div>
              <div className="social-icon facebook" onClick={() => handleDemoSocialClick("Facebook")}><FaFacebookF /></div>
              <div className="social-icon twitter" onClick={() => handleDemoSocialClick("Twitter")}><FaTwitter /></div>
              <div className="social-icon github" onClick={() => handleDemoSocialClick("GitHub")}><FaGithub /></div>
            </div>

            <p className="switch-text">
              Don't have an account?
              <span className="switch-link" onClick={() => navigate('/signup')}>
                {' '}Sign Up
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignIn;
