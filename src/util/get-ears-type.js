const getEarsType = function getEarsType(character) {
  // Return default value if character is null/undefiend
  if (!character) {
    return "0";
  } 

  return character.highFloraEars
    ? "3"
    : character.illiumEars
    ? "2"
    : character.mercEars
    ? "1"
    : "0";
};

export default getEarsType;
