import { reducerCreator  } from "./_helper";    

export const WEAPON_INIT = "WEAPON_INIT";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [WEAPON_INIT]: (state, payload) => [...payload],
});

export default {
  initialState,
  reducer,
};