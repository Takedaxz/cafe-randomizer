
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Randomizer from './pages/Randomizer';
import AllCafes from './pages/AllCafes';

const NotFound = () => (
  <div className="main-content" style={{ textAlign: 'center', marginTop: '5rem' }}>
    <h2>404 - Page Not Found</h2>
    <p>The page you are looking for does not exist.</p>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="randomizer" element={<Randomizer />} />
        <Route path="all-cafes" element={<AllCafes />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
