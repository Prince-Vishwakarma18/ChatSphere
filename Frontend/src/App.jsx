import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import MainLayout from './layout/MainLayout';
import ProfilePage from './pages/ProfilePage';
import { useSelector } from 'react-redux';

function App() {
  const { authUser, isAuthenticated } = useSelector((state) => state.user);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={authUser ? <MainLayout /> : <HomePage />}
        />
        <Route
          path="/profile"
          element={isAuthenticated ? <ProfilePage /> : <HomePage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
