import { reducerCreator } from "./_helper";

export const GLOVES_INITIAL = "GLOVES_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [GLOVES_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
