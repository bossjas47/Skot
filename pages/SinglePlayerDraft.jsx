import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllHeroes, saveDraft, saveUserStats } from '../services/draftService';
import '../styles/SinglePlayerDraft.css';

const DRAFT_ORDER = [
  { phase: 1, team: 'blue', action: 'ban' },
  { phase: 1, team: 'red', action: 'ban' },
  { phase: 2, team: 'blue', action: 'ban' },
  { phase: 2, team: 'red', action: 'ban' },
  { phase: 3, team: 'blue', action: 'ban' },
  { phase: 3, team: 'red', action: 'ban' },
  { phase: 4, team: 'blue', action: 'pick' },
  { phase: 4, team: 'red', action: 'pick' },
  { phase: 5, team: 'red', action: 'pick' },
  { phase: 5, team: 'blue', action: 'pick' },
  { phase: 6, team: 'blue', action: 'pick' },
  { phase: 6, team: 'red', action: 'pick' },
  { phase: 7, team: 'red', action: 'pick' },
  { phase: 7, team: 'blue', action: 'pick' },
  { phase: 8, team: 'blue', action: 'pick' },
];

const TIMER_DURATION = 30;

function SinglePlayerDraft({ user, onNavigate }) {
  const [heroes] = useState(getAllHeroes());
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [timer, setTimer] = useState(TIMER_DURATION);
  const [blueBans, setBlueBans] = useState([]);
  const [redBans, setRedBans] = useState([]);
  const [bluePicks, setBluePicks] = useState([]);
  const [redPicks, setRedPicks] = useState([]);
  const [selectedHeroes, setSelectedHeroes] = useState(new Set());
  const [roleFilter, setRoleFilter] = useState(null);
  const [saving, setSaving] = useState(false);

  const currentPhase = DRAFT_ORDER[currentPhaseIndex];
  const isCurrentTeamBlue = currentPhase?.team === 'blue';
  const isCurrentTeamAI = !isCurrentTeamBlue;

  // Timer logic
  useEffect(() => {
    if (currentPhaseIndex >= DRAFT_ORDER.length) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          // Auto-advance to next phase
          if (isCurrentTeamAI) {
            // AI picks a random hero
            const available = heroes.filter(
              (h) => !selectedHeroes.has(h.id)
            );
            if (available.length > 0) {
              const randomHero = available[Math.floor(Math.random() * available.length)];
              handleAIPick(randomHero.id);
            }
          }
          setCurrentPhaseIndex((prev) => prev + 1);
          return TIMER_DURATION;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentPhaseIndex, heroes, selectedHeroes, isCurrentTeamAI]);

  const handleHeroSelect = (heroId) => {
    if (selectedHeroes.has(heroId)) return;

    const newSelected = new Set(selectedHeroes);
    newSelected.add(heroId);
    setSelectedHeroes(newSelected);

    if (currentPhase.action === 'ban') {
      if (isCurrentTeamBlue) {
        setBlueBans([...blueBans, heroId]);
      } else {
        setRedBans([...redBans, heroId]);
      }
    } else {
      if (isCurrentTeamBlue) {
        setBluePicks([...bluePicks, heroId]);
      } else {
        setRedPicks([...redPicks, heroId]);
      }
    }

    // Auto-advance
    setCurrentPhaseIndex((prev) => prev + 1);
    setTimer(TIMER_DURATION);
  };

  const handleAIPick = (heroId) => {
    const newSelected = new Set(selectedHeroes);
    newSelected.add(heroId);
    setSelectedHeroes(newSelected);

    if (currentPhase.action === 'ban') {
      setRedBans([...redBans, heroId]);
    } else {
      setRedPicks([...redPicks, heroId]);
    }
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    try {
      const draftData = {
        mode: 'single',
        blueBans,
        bluePicks,
        redBans,
        redPicks,
        blueTeamName: 'Your Team',
        redTeamName: 'AI Team',
        completedAt: new Date(),
      };

      await saveDraft(user.uid, draftData);

      // Update stats
      const stats = {
        totalDrafts: 1,
        totalSingleDrafts: 1,
        winRate: Math.random() > 0.5 ? 1 : 0,
      };
      await saveUserStats(user.uid, stats);

      alert('Draft saved successfully!');
      onNavigate('home');
    } catch (error) {
      console.error('Error saving draft:', error);
      alert('Error saving draft');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setCurrentPhaseIndex(0);
    setTimer(TIMER_DURATION);
    setBlueBans([]);
    setRedBans([]);
    setBluePicks([]);
    setRedPicks([]);
    setSelectedHeroes(new Set());
  };

  const filteredHeroes = roleFilter
    ? heroes.filter((h) => h.role === roleFilter)
    : heroes;

  const availableHeroes = filteredHeroes.filter((h) => !selectedHeroes.has(h.id));

  return (
    <div className="draft-container">
      <header className="draft-header">
        <button onClick={() => onNavigate('home')} className="back-button">
          ← Back
        </button>
        <h1>Single Player Draft</h1>
        <div className="timer">{timer}s</div>
      </header>

      <div className="draft-content">
        {/* Draft Board */}
        <div className="draft-board">
          <div className="team blue-team">
            <h2>Blue Team (You)</h2>
            <div className="bans">
              <h3>Bans</h3>
              <div className="hero-list">
                {blueBans.map((heroId) => {
                  const hero = heroes.find((h) => h.id === heroId);
                  return (
                    <div key={heroId} className="hero-badge">
                      {hero?.name}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="picks">
              <h3>Picks</h3>
              <div className="hero-list">
                {bluePicks.map((heroId) => {
                  const hero = heroes.find((h) => h.id === heroId);
                  return (
                    <div key={heroId} className="hero-badge">
                      {hero?.name}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="team red-team">
            <h2>Red Team (AI)</h2>
            <div className="bans">
              <h3>Bans</h3>
              <div className="hero-list">
                {redBans.map((heroId) => {
                  const hero = heroes.find((h) => h.id === heroId);
                  return (
                    <div key={heroId} className="hero-badge">
                      {hero?.name}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="picks">
              <h3>Picks</h3>
              <div className="hero-list">
                {redPicks.map((heroId) => {
                  const hero = heroes.find((h) => h.id === heroId);
                  return (
                    <div key={heroId} className="hero-badge">
                      {hero?.name}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Selection */}
        {currentPhaseIndex < DRAFT_ORDER.length && isCurrentTeamBlue && (
          <div className="hero-selection">
            <div className="phase-info">
              <p>
                {currentPhase.action === 'ban' ? '🚫 Ban' : '✅ Pick'} Phase {currentPhase.phase}
              </p>
            </div>

            <div className="role-filter">
              {['Fighter', 'Tank', 'Mage', 'Marksman', 'Assassin', 'Support'].map(
                (role) => (
                  <button
                    key={role}
                    className={`role-btn ${roleFilter === role ? 'active' : ''}`}
                    onClick={() =>
                      setRoleFilter(roleFilter === role ? null : role)
                    }
                  >
                    {role}
                  </button>
                )
              )}
            </div>

            <div className="hero-grid">
              {availableHeroes.map((hero) => (
                <motion.div
                  key={hero.id}
                  whileHover={{ scale: 1.05 }}
                  className="hero-card"
                  onClick={() => handleHeroSelect(hero.id)}
                >
                  <div className="hero-name">{hero.name}</div>
                  <div className="hero-role">{hero.role}</div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Draft Complete */}
        {currentPhaseIndex >= DRAFT_ORDER.length && (
          <div className="draft-complete">
            <h2>Draft Complete!</h2>
            <button
              onClick={handleSaveDraft}
              disabled={saving}
              className="save-button"
            >
              {saving ? 'Saving...' : '💾 Save Draft'}
            </button>
            <button onClick={handleReset} className="reset-button">
              🔄 Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SinglePlayerDraft;
