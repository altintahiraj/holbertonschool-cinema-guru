import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './navigation.css';
import Activity from '../Activity.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFolder, faStar, faClock } from '@fortawesome/free-solid-svg-icons';

const SideBar = ({ userUsername }) => {
  const [selected, setSelected] = useState('home');
  const [small, setSmall] = useState(true);
  const [activities, setActivities] = useState([]);
  const [showActivities, setShowActivities] = useState(false);

  const navigate = useNavigate();

  const setPage = (pageName) => {
    setSelected(pageName);
    if (pageName === 'home') navigate('/home');
    if (pageName === 'favorites') navigate('/favorites');
    if (pageName === 'watchlater') navigate('/watchlater');
  };

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      axios
        .get('http://localhost:8000/api/activity', {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
        .then((response) => {
          setActivities(response.data);
        })
        .catch((error) => {
          console.log(`Error: ${error}`);
        });
    }
  }, []);

  const handleMouseOver = () => {
    setSmall(false);
    setShowActivities(true);
  };

  const handleMouseOut = () => {
    setSmall(true);
    setShowActivities(false);
  };

  const navItems = [
    { key: 'home', label: 'Home', icon: faFolder },
    { key: 'favorites', label: 'Favorites', icon: faStar },
    { key: 'watchlater', label: 'Watch Later', icon: faClock },
  ];

  return (
    <nav
      className={`dashboardMenu ${!small ? 'expanded' : ''}`}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
    >
      <ul className="dashboardList">
        {navItems.map((item) => (
          <li
            key={item.key}
            className={selected === item.key ? 'activeNav' : ''}
            onClick={() => setPage(item.key)}
          >
            <FontAwesomeIcon icon={item.icon} />
            <span className="navLabel">{item.label}</span>
          </li>
        ))}
      </ul>

      {showActivities && activities.length > 0 && (
        <div className="activityPanel">
          <div className="activityContainer">
            <h4>Latest Activities</h4>
            <ul className="activityList">
              {activities.slice(0, 10).map((item) => (
                <Activity key={item.id} activity={item} user={userUsername} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default SideBar;
