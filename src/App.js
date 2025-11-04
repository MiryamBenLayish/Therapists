import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav/nav.jsx';
import {Therapists} from './components/Therapists/therapists.jsx'
function App() {
  return (
    <Router>
      <Nav />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Therapists></Therapists>} />
          <Route path="/my-profile" element={<h1>הפרופיל שלי</h1>} />
          <Route path="/update-profile" element={<h1>עדכון פרופיל</h1>} />
          <Route path="/call-routers" element={<h1>נתבי שיחות</h1>} />
          <Route path="/rules-tables" element={<h1>טבלאות כללים</h1>} />
          <Route path="/relationships" element={<h1>קשרי מטפלים</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
