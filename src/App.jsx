import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CompanyList from './pages/CompanyList';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/companies" element={<CompanyList />} />
          <Route path="/news" element={<div className="text-center text-muted py-20">News Section Coming Soon</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
