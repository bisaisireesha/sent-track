import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Abstract from './components/Abstract';
import ProblemStatement from './components/ProblemStatement';
import ProposedSolution from './components/ProposedSolution';
import TechStack from './components/TechStack';
import Architecture from './components/Architecture';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import ModelComparison from './components/ModelComparison';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark-darker overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />

        <div className="space-y-0">
          <Abstract />
          <ProblemStatement />
          <ProposedSolution />
          <TechStack />
          <Architecture />
          <Features />
          <Dashboard />
          <ModelComparison />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
