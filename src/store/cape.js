import { reducerCreator } from "./_helper";

export const CAPE_INIT = "CAPE_INIT";

const initialState = [];

const reducer = reducerCreator(initialState, {
  [CAPE_INIT]: (state, payload) => [...payload],
});

export default {
  initialState,
  reducer,
};
