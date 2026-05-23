
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AccountDetail from './pages/AccountDetail';
import SellAccount from './pages/SellAccount';
import Safety from './pages/Safety';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/account/:id" element={<AccountDetail />} />
          <Route path="/sell" element={<SellAccount />} />
          <Route path="/safety" element={<Safety />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
