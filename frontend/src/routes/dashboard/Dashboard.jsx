import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './dashboard.css';
import Header from '../../components/navigation/Header.jsx';
import SideBar from '../../components/navigation/SideBar.jsx';
import HomePage from './HomePage.jsx';
import Favorites from './Favorites.jsx';
import WatchLater from './WatchLater.jsx';

const Dashboard = ({ userUsername, setIsLoggedIn }) => {
  return (
    <BrowserRouter>
      <div className="dashboardWrapper">
        <Header userUsername={userUsername} setIsLoggedIn={setIsLoggedIn} />
        <div className="dashboardBody">
          <SideBar userUsername={userUsername} />
          <main className="dashboardContent">
            <Routes>
              <Route path="/home" element={<HomePage />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/watchlater" element={<WatchLater />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default Dashboard;
