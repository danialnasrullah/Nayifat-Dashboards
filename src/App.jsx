import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ExecutiveDashboard from './pages/Executive/ExecutiveDashboard';
import LendingDashboard from './pages/Lending/LendingDashboard';
import RiskDashboard from './pages/Risk/RiskDashboard';
import CollectionsDashboard from './pages/Collections/CollectionsDashboard';
import CardsDashboard from './pages/Cards/CardsDashboard';
import CrowdfundingDashboard from './pages/Crowdfunding/CrowdfundingDashboard';
import FinanceDashboard from './pages/Finance/FinanceDashboard';
import HRDashboard from './pages/HR/HRDashboard';
import ComplianceDashboard from './pages/Compliance/ComplianceDashboard';
import TechnologyDashboard from './pages/Technology/TechnologyDashboard';

// Routes configuration

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/executive" replace />} />
          <Route path="executive" element={<ExecutiveDashboard />} />
          <Route path="lending" element={<LendingDashboard />} />
          <Route path="risk" element={<RiskDashboard />} />
          <Route path="collections" element={<CollectionsDashboard />} />
          <Route path="cards" element={<CardsDashboard />} />
          <Route path="crowdfunding" element={<CrowdfundingDashboard />} />
          <Route path="finance" element={<FinanceDashboard />} />
          <Route path="hr" element={<HRDashboard />} />
          <Route path="compliance" element={<ComplianceDashboard />} />
          <Route path="tech" element={<TechnologyDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
