import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Play from './pages/Play';
import MyDay from './pages/MyDay';
import Talk from './pages/Talk';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Children from './pages/Children';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/play" element={<Play />} />
      <Route path="/my-day" element={<MyDay />} />
      <Route path="/talk" element={<Talk />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/children"
        element={
          <ProtectedRoute>
            <Children />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;