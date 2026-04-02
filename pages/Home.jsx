import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Home.css';

function Home({ user, onNavigate }) {
  return (
    <div className="home-container">
      <header className="header">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="logo"
        >
          🎮 RoV Draft Arena
        </motion.div>
      </header>

      <main className="main-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-section"
        >
          <h1>Master Your Draft</h1>
          <p>Practice your Ban/Pick strategy with our advanced draft training system.</p>

          <div className="features-grid">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="feature-card"
              onClick={() => onNavigate('draft')}
            >
              <div className="feature-icon">🎯</div>
              <h3>Single Player</h3>
              <p>Practice against AI with realistic timers</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="feature-card"
            >
              <div className="feature-icon">⚔️</div>
              <h3>PvP Mode</h3>
              <p>Challenge friends in real-time draft battles</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="feature-card"
            >
              <div className="feature-icon">🤖</div>
              <h3>AI Coach</h3>
              <p>Get smart recommendations and analysis</p>
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="cta-button"
            onClick={() => onNavigate('draft')}
          >
            ▶ Start Training
          </motion.button>
        </motion.div>
      </main>
    </div>
  );
}

export default Home;
