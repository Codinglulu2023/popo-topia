import { reducerCreator } from "./_helper";

export const PET_INITIAL = "PET_INITIAL";

const initialState = [];
const reducer = reducerCreator(initialState, {
  [PET_INITIAL]: (state, payload) => payload,
});

export default {
  initialState,
  reducer,
};