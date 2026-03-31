import './auth.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faKey } from '@fortawesome/free-solid-svg-icons';

const Login = ({ username, password, setUsername, setPassword }) => {
  return (
    <div className="loginContainer">
      <h2>Sign in with your account</h2>
      <div className="inputGroup">
        <label>
          <FontAwesomeIcon icon={faUser} />
          Username:
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="inputGroup">
        <label>
          <FontAwesomeIcon icon={faKey} />
          Password:
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit" className="btnAuth">
        <FontAwesomeIcon icon={faKey} />
        Sign In
      </button>
    </div>
  );
};

export default Login;
