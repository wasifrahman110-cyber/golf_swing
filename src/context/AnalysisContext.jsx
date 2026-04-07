import { createContext, useContext, useReducer } from 'react';

const AnalysisContext = createContext(null);
const AnalysisDispatchContext = createContext(null);

const initialState = {
  step: 'landing',
  masterVideo: null,
  playerVideo: null,
  masterPoses: null,
  playerPoses: null,
  masterPhases: null,
  playerPhases: null,
  alignment: null,
  comparison: null,
  scores: null,
  processingStatus: {
    stage: 'idle',
    progress: 0,
    message: '',
  },
  error: null,
};

function analysisReducer(state, action) {
  switch (action.type) {
    case 'SET_VIDEOS':
      return {
        ...state,
        masterVideo: action.masterVideo,
        playerVideo: action.playerVideo,
      };
    case 'SET_STEP':
      return { ...state, step: action.step };
    case 'UPDATE_PROCESSING':
      return {
        ...state,
        processingStatus: { ...state.processingStatus, ...action.payload },
      };
    case 'SET_MASTER_POSES':
      return { ...state, masterPoses: action.poses };
    case 'SET_PLAYER_POSES':
      return { ...state, playerPoses: action.poses };
    case 'SET_PHASES':
      return {
        ...state,
        masterPhases: action.masterPhases,
        playerPhases: action.playerPhases,
      };
    case 'SET_ALIGNMENT':
      return { ...state, alignment: action.alignment };
    case 'SET_COMPARISON':
      return { ...state, comparison: action.comparison };
    case 'SET_SCORES':
      return { ...state, scores: action.scores };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    case 'RESET':
      return {
        ...initialState,
        step: 'upload',
        processingStatus: { stage: 'idle', progress: 0, message: '' },
      };
    default:
      return state;
  }
}

export function AnalysisProvider({ children }) {
  const [state, dispatch] = useReducer(analysisReducer, initialState);

  return (
    <AnalysisContext value={state}>
      <AnalysisDispatchContext value={dispatch}>
        {children}
      </AnalysisDispatchContext>
    </AnalysisContext>
  );
}

export function useAnalysisState() {
  const context = useContext(AnalysisContext);
  if (context === null) {
    throw new Error('useAnalysisState must be used within AnalysisProvider');
  }
  return context;
}

export function useAnalysisDispatch() {
  const context = useContext(AnalysisDispatchContext);
  if (context === null) {
    throw new Error('useAnalysisDispatch must be used within AnalysisProvider');
  }
  return context;
}
