import './navigation.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOut } from '@fortawesome/free-solid-svg-icons';

const Header = ({ userUsername, setIsLoggedIn }) => {
  const logout = () => {
    localStorage.removeItem('accessToken');
    setIsLoggedIn(false);
  };

  return (
    <nav className="navMenu">
      <h2 className="navLogo">Cinema Guru</h2>
      <img
        src="https://picsum.photos/100/100"
        alt="avatar"
        className="avatar"
      />
      <p className="welcomeMsg">Welcome, {userUsername}!</p>
      <span className="logoutBtn" onClick={logout}>
        <FontAwesomeIcon icon={faSignOut} />
        Logout
      </span>
    </nav>
  );
};

export default Header;
