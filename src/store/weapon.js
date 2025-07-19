import { reducerCreator  } from "./_helper";    

export const WEAPON_INITIAL = "WEAPON_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [WEAPON_INITIAL]: (state, payload) => [...payload],
});

export default {
  initialState,
  reducer,
};