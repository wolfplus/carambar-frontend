import { Joke } from '../types/joke';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api';

export async function fetchRandomJoke(): Promise<Joke> {
  const response = await fetch(`${API_BASE_URL}/jokes/random`);
  
  if (!response.ok) {
    throw new Error('Error fetching joke');
  }
  
  return response.json();
}

export const fetchExternalJoke = async (): Promise<Joke> => {
  const res = await fetch(`${API_BASE_URL}/jokes/external`);
  
  if (!res.ok) {
    throw new Error('Error fetching external joke');
  }
  
  return res.json();
};

