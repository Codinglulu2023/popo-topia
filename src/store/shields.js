import { reducerCreator } from "./_helper";

export const SHIELDS_INITIAL = "SHIELDS_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [SHIELDS_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
