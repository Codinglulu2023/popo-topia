import { getHairColorId } from "@utils/group-hair";
import { getFaceColorId } from "@utils/group-face";
import getSkinRegion from "@utils/get-skin-region";
import getEarsType from "@utils/get-ears-type";
import getSelectedItemInfo from "@utils/get-selected-item-info";
import { pickAll } from "ramda";

const getCharacterUpdateData = function getCharacterUpdateData(character) {
  // Debug logging and null check
  console.log("getCharacterUpdateData called with:", {
    characterId: character?.id,
    hasSelectedItems: !!character?.selectedItems,
    hasSkin: !!character?.skin,
    hasMixDye: !!character?.mixDye,
  });

  // Early return with safe defaults if character is null/undefined
  if (!character) {
    console.error("getCharacterUpdateData received null/undefined character");
    return {
      name: "",
      hair: { id: "", colorId: "0" },
      face: { id: "", colorId: "0" },
      skin: { id: "2000" },
      earsType: "0",
      mixHairColorId: "0",
      mixHairOpacity: 0.5,
      mixFaceColorId: "0",
      mixFaceOpacity: 0.5,
      overall: { id: "" },
      hat: { id: "" },
    };
  }

  const name = character.name || "";
  const characterHairId = character.selectedItems?.Hair?.id || "";
  const characterFaceId = character.selectedItems?.Face?.id || "";
  const characterHairColorId = characterHairId
    ? getHairColorId(characterHairId) + ""
    : "0";
  const characterFaceColorId = characterFaceId
    ? getFaceColorId(characterFaceId) + ""
    : "0";
  const skin = getSkinRegion(character.skin || "2000");
  const earsType = getEarsType(character);
  const mixHairColorId = character.mixDye?.hairColorId || characterHairColorId;
  const mixHairOpacity = character.mixDye?.hairOpacity || 0.5;
  const mixFaceColorId = character.mixDye?.faceColorId || characterFaceColorId;
  const mixFaceOpacity = character.mixDye?.faceOpacity || 0.5;
  const overall = getSelectedItemInfo(character, "Overall");
  const hat = getSelectedItemInfo(character, "Hat");
  const shoes = getSelectedItemInfo(character, "Shoes");
  const pet = getSelectedItemInfo(character, "Pet");
  const weapon = getSelectedItemInfo(character, "Weapon");
  const cape = getSelectedItemInfo(character, "Cape");

  return {
    name,
    hair: {
      ...pickAll(
        ["id", "region", "version"],
        character.selectedItems?.Hair || {}
      ),
      colorId: characterHairColorId,
    },
    face: {
      ...pickAll(
        ["id", "region", "version"],
        character.selectedItems?.Face || {}
      ),
      colorId: characterFaceColorId,
    },
    skin,
    earsType,
    mixHairColorId,
    mixHairOpacity,
    mixFaceColorId,
    mixFaceOpacity,
    overall,
    hat,
    shoes,
    pet,
    weapon,
    cape,
  };
};

export default getCharacterUpdateData;