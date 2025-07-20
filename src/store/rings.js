import { reducerCreator } from "./_helper";

export const RINGS_INITIAL = "RINGS_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [RINGS_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
