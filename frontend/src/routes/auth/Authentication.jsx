import { useState } from 'react';
import axios from 'axios';
import './auth.css';
import Login from './Login.jsx';
import Register from './Register.jsx';

const Authentication = ({ setIsLoggedIn, setUserUsername }) => {
  const [_switch, setSwitch] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (onSubmit) => {
    onSubmit.preventDefault();

    const url = _switch
      ? 'http://localhost:8000/api/auth/login'
      : 'http://localhost:8000/api/auth/register';

    axios
      .post(url, { username, password })
      .then((response) => {
        const accessToken = response.data.accessToken;
        localStorage.setItem('accessToken', accessToken);
        setUserUsername(username);
        setIsLoggedIn(true);
      })
      .catch((error) => {
        console.log(`Error: ${error}`);
      });
  };

  return (
    <div className="authContainer">
      <div className="formAuth">
        <div className="authTabs">
          <button
            className={`btn ${_switch ? 'active' : 'nonActive'}`}
            onClick={() => setSwitch(true)}
          >
            Sign In
          </button>
          <button
            className={`btn ${!_switch ? 'active' : 'nonActive'}`}
            onClick={() => setSwitch(false)}
          >
            Sign Up
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {_switch ? (
            <Login
              username={username}
              password={password}
              setUsername={setUsername}
              setPassword={setPassword}
            />
          ) : (
            <Register
              username={username}
              password={password}
              setUsername={setUsername}
              setPassword={setPassword}
            />
          )}
        </form>
      </div>
    </div>
  );
};

export default Authentication;
