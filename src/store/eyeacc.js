import { reducerCreator } from "./_helper";

export const EYEACC_INITIAL = "EYEACC_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [EYEACC_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
