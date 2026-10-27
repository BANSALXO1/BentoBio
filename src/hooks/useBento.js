import { useContext } from 'react';
import BentoContext from '../context/bentoContext';

function useBento() {
  const context = useContext(BentoContext);

  if (!context) {
    throw new Error('useBento must be used inside BentoProvider.');
  }

  return context;
}

export default useBento;
