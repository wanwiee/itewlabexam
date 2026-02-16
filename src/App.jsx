import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderComponent from './components/HeaderComponent';
import Home from './pages/Home';
import Students from './pages/Students';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <HeaderComponent />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<Students />} />
          </Routes>
        </main>
        <footer className="bg-dark text-light text-center py-3 mt-5">
          <div className="container">
            <p className="mb-0">
              <i className="bi bi-mortarboard-fill me-2"></i>
              Student Info App &copy; 2024 | Built with React & Bootstrap
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
