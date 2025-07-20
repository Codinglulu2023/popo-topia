import { reducerCreator } from "./_helper";

export const EARRINGS_INITIAL = "EARRINGS_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [EARRINGS_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
