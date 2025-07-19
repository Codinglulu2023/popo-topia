import { reducerCreator } from "./_helper";

export const SHOES_INITIAL = "SHOES_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [SHOES_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};