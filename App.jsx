import React, { useState, useEffect } from 'react';
import { auth } from './firebaseConfig';
import { signInAnonymously, onAuthStateChanged, signOut } from 'firebase/auth';
import Home from './pages/Home';
import SinglePlayerDraft from './pages/SinglePlayerDraft';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        // Sign in anonymously
        signInAnonymously(auth)
          .then((result) => {
            setUser(result.user);
          })
          .catch((error) => {
            console.error('Error signing in:', error);
          });
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading RoV Draft Arena...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {currentPage === 'home' && (
        <Home user={user} onNavigate={setCurrentPage} />
      )}
      {currentPage === 'draft' && (
        <SinglePlayerDraft user={user} onNavigate={setCurrentPage} />
      )}
    </div>
  );
}

export default App;
