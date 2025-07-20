import { reducerCreator } from "./_helper";

export const FACEACC_INITIAL = "FACEACC_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [FACEACC_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};
