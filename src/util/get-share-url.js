import {
  clone,
  pick,
  pipe,
  evolve,
  ifElse,
  identity,
  map,
  when,
  is,
} from "ramda";

const getShareUrl = function getShareUrl(character) {
  // Check if we're in a browser context and if character exists
  if (typeof window === "undefined" || !character) {
    console.error("getShareUrl called with invalid parameters:", {
      isBrowser: typeof window !== "undefined",
      hasCharacter: !!character,
    });
    return "#invalid-share";
  }

  try {
    const path = `${window.location.origin}/share?character=`;
    const necessityDataQuery = pipe(
      clone,
      pick([
        "name",
        "skin",
        "selectedItems",
        "mercEars",
        "illiumEars",
        "highFloraEars",
        "mixDye",
      ]),
      evolve({
        mercEars: ifElse(identity, identity, () => undefined),
        illiumEars: ifElse(identity, identity, () => undefined),
        highFloraEars: ifElse(identity, identity, () => undefined),
        // Only map over selectedItems if it exists and is an object
        selectedItems: when(is(Object), map(pick(["id", "region", "version"]))),
      }),
      JSON.stringify,
      window.encodeURIComponent
    )(character);

    return path + necessityDataQuery;
  } catch (error) {
    console.error("Error generating share URL:", error);
    return "#...";
  }
};

export default getShareUrl;
