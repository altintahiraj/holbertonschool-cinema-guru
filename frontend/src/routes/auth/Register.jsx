import './auth.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faKey } from '@fortawesome/free-solid-svg-icons';

const Register = ({ username, password, setUsername, setPassword }) => {
  return (
    <div className="registerContainer">
      <h2>Create a new account</h2>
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
        Sign Up
      </button>
    </div>
  );
};

export default Register;
