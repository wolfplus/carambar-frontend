import React, { useState } from 'react';
import { fetchRandomJoke, fetchExternalJoke } from '../services/api';
import { Joke } from '../types/joke';
import logo from '../assets/logo.png';
import smile from '../assets/carambar_smile.png';
import './LandingPage.scss';

const LandingPage: React.FC = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGetJoke() {
    setLoading(true);
    setError(null);
    
    try {
      const joke = await fetchRandomJoke();
      setJoke(joke);
    } catch (err) {
      setError('Impossible de charger une blague. Veuillez réessayer.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleGetExternalJoke = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const joke = await fetchExternalJoke();
      setJoke(joke);
    } catch (err) {
      setError('Impossible de charger une blague externe. Veuillez réessayer.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="landing-page">
      <div className="landing-page__smile">
        <img src={smile} alt="Carambar smile" />
      </div>
      <div className="landing-page__container">
        <header className="landing-page__header">
          <img src={logo} alt="Carambar Logo" className="landing-page__logo" />
          <h1 className="landing-page__title">Carambar & Co</h1>
          <p className="landing-page__subtitle">Votre source de blagues quotidiennes</p>
        </header>
        
        <main className="landing-page__main">
          <div className="landing-page__buttons">
            <button
              className="landing-page__button"
              onClick={handleGetJoke}
              disabled={loading}
            >
              {loading ? 'Chargement...' : 'Blagues non exhaustive'}
            </button>
            <button
              className="landing-page__button"
              onClick={handleGetExternalJoke}
              disabled={loading}
            >
              {loading ? 'Chargement...' : 'Blague à l\'infini'}
            </button>
          </div>
          
          {error && (
            <div className="landing-page__error">
              {error}
            </div>
          )}
          
          {joke && !loading && (
            <div className="landing-page__joke">
              {joke.blague && joke.reponse ? (
                <>
                  <p className="landing-page__joke-question">{joke.blague}</p>
                  <p className="landing-page__joke-answer">{joke.reponse}</p>
                </>
              ) : (
                <p className="landing-page__joke-text">{joke.texte}</p>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default LandingPage;

