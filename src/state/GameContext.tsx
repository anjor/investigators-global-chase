import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { gameReducer, initialState, type GameAction, type GameState } from './gameReducer';

const StateContext = createContext<GameState>(initialState);
const DispatchContext = createContext<Dispatch<GameAction>>(() => {});

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>{children}</DispatchContext.Provider>
    </StateContext.Provider>
  );
}

export function useGame(): GameState {
  return useContext(StateContext);
}

export function useGameDispatch(): Dispatch<GameAction> {
  return useContext(DispatchContext);
}
