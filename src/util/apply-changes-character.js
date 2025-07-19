import {
  add,
  clone,
  evolve,
  isEmpty,
  isNil,
  mergeRight,
  pick,
  pipe,
} from "ramda";
import getEarsType from "@utils/get-ears-type";

/**
 * applyChangesCharacter
 * @description transparentify character items except face
 * @param {Character}
 * @return {Character}
 */
const applyChangesCharacter = function applyChangesCharacter(
  character,
  characterChanges,
  regionData
) {
  // Debug logging to help identify issues
  console.log("applyChangesCharacter called with:", {
    character: character
      ? { id: character.id, selectedItems: !!character.selectedItems }
      : null,
    characterChanges: characterChanges
      ? {
          hair: !!characterChanges.hair,
          face: !!characterChanges.face,
          overall: !!characterChanges.overall,
          hat: !!characterChanges.hat,
          skin: !!characterChanges.skin,
        }
      : null,
    regionData: !!regionData,
  });

  if (isEmpty(character) || isNil(character)) {
    console.log("Character is empty or nil, returning unchanged");
    return character;
  }

  // Ensure characterChanges has all required properties
  if (!characterChanges) {
    console.log("characterChanges is undefined, returning unchanged character");
    return character;
  }

  const copyCharacter = clone(character);
  copyCharacter.isChange = false;

  // Ensure selectedItems exists
  if (!copyCharacter.selectedItems) {
    copyCharacter.selectedItems = {};
  }
  if (characterChanges.name && characterChanges.name !== character.name) {
    copyCharacter.name = characterChanges.name;
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.skin &&
    characterChanges.skin.id &&
    copyCharacter.skin &&
    +characterChanges.skin.id !== +copyCharacter.skin
  ) {
    copyCharacter.skin = characterChanges.skin.id;
    copyCharacter.selectedItems.Body = mergeRight(
      copyCharacter.selectedItems.Body || {},
      evolve({ id: Number }, characterChanges.skin)
    );
    copyCharacter.selectedItems.Head = mergeRight(
      copyCharacter.selectedItems.Head || {},
      evolve({ id: pipe(Number, add(10000)) }, characterChanges.skin)
    );
    copyCharacter.isChange = true;
  }
  const originEarsType = getEarsType(copyCharacter);
  if (characterChanges.earsType !== originEarsType) {
    copyCharacter.mercEars = characterChanges.earsType === "1";
    copyCharacter.illiumEars = characterChanges.earsType === "2";
    copyCharacter.highFloraEars = characterChanges.earsType === "3";
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.hair &&
    characterChanges.hair.id &&
    (!copyCharacter.selectedItems.Hair ||
      characterChanges.hair.id !==
        (copyCharacter.selectedItems.Hair &&
          copyCharacter.selectedItems.Hair.id))
  ) {
    copyCharacter.selectedItems.Hair = mergeRight(
      copyCharacter.selectedItems.Hair || {},
      {
        id: characterChanges.hair.id,
        ...pick(
          ["region", "version"],
          characterChanges.hair.region ? characterChanges.hair : regionData
        ),
      }
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.face &&
    characterChanges.face.id &&
    (!copyCharacter.selectedItems.Face ||
      characterChanges.face.id !==
        (copyCharacter.selectedItems.Face &&
          copyCharacter.selectedItems.Face.id))
  ) {
    copyCharacter.selectedItems.Face = mergeRight(
      copyCharacter.selectedItems.Face || {},
      {
        id: characterChanges.face.id,
        ...pick(
          ["region", "version"],
          characterChanges.face.region ? characterChanges.face : regionData
        ),
      }
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.overall &&
    characterChanges.overall.id &&
    (!copyCharacter.selectedItems.Overall ||
      characterChanges.overall.id !==
        (copyCharacter.selectedItems.Overall &&
          copyCharacter.selectedItems.Overall.id))
  ) {
    copyCharacter.selectedItems.Overall = mergeRight(
      copyCharacter.selectedItems.Overall || {},
      characterChanges.overall
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.hat &&
    characterChanges.hat.id &&
    (!copyCharacter.selectedItems.Hat ||
      characterChanges.hat.id !==
        (copyCharacter.selectedItems.Hat && copyCharacter.selectedItems.Hat.id))
  ) {
    copyCharacter.selectedItems.Hat = mergeRight(
      copyCharacter.selectedItems.Hat || {},
      characterChanges.hat
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.shoes &&
    characterChanges.shoes.id &&
    (!copyCharacter.selectedItems.Shoes ||
      characterChanges.shoes.id !==
        (copyCharacter.selectedItems.Shoes &&
          copyCharacter.selectedItems.Shoes.id))
  ) {
    copyCharacter.selectedItems.Shoes = mergeRight(
      copyCharacter.selectedItems.Shoes || {},
      characterChanges.shoes
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.pet &&
    characterChanges.pet.id &&
    (!copyCharacter.selectedItems.Pet ||
      characterChanges.pet.id !==
        (copyCharacter.selectedItems.Pet && copyCharacter.selectedItems.Pet.id))
  ) {
    copyCharacter.selectedItems.Pet = mergeRight(
      copyCharacter.selectedItems.Pet || {},
      characterChanges.pet
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.weapon &&
    characterChanges.weapon.id &&
    (!copyCharacter.selectedItems.Weapon ||
      characterChanges.weapon.id !==
        (copyCharacter.selectedItems.Weapon &&
          copyCharacter.selectedItems.Weapon.id))
  ) {
    copyCharacter.selectedItems.Weapon = mergeRight(
      copyCharacter.selectedItems.Weapon || {},
      characterChanges.weapon
    );
    copyCharacter.isChange = true;
  }
  if (
    characterChanges.cape &&
    characterChanges.cape.id &&
    (!copyCharacter.selectedItems.Cape ||
      characterChanges.cape.id !==
        (copyCharacter.selectedItems.Cape &&
          copyCharacter.selectedItems.Cape.id))
  ) {
    copyCharacter.selectedItems.Cape = mergeRight(
      copyCharacter.selectedItems.Cape || {},
      characterChanges.cape
    );
    copyCharacter.isChange = true;
  }
  // has mix-dye hair
  if (
    (characterChanges.mixHairColorId &&
      characterChanges.hairColorId &&
      characterChanges.mixHairColorId !== characterChanges.hairColorId) ||
    (characterChanges.mixFaceColorId &&
      characterChanges.faceColorId &&
      characterChanges.mixFaceColorId !== characterChanges.faceColorId)
  ) {
    copyCharacter.mixDye = {
      hairColorId: characterChanges.mixHairColorId || "",
      hairOpacity: characterChanges.mixHairOpacity || 0.5,
      faceColorId: characterChanges.mixFaceColorId || "",
      faceOpacity: characterChanges.mixFaceOpacity || 0.5,
    };

    // Safely compare values with null checks
    const hairColorIsDifferent =
      characterChanges.hairColorId &&
      copyCharacter.mixDye.hairColorId &&
      characterChanges.hairColorId !== copyCharacter.mixDye.hairColorId;

    const faceColorIsDifferent =
      characterChanges.faceColorId &&
      copyCharacter.mixDye.faceColorId &&
      characterChanges.faceColorId !== copyCharacter.mixDye.faceColorId;

    // has different mix color - with careful null checking
    if (
      !character.mixDye ||
      (hairColorIsDifferent &&
        character.mixDye &&
        typeof character.mixDye.hairOpacity !== "undefined" &&
        typeof characterChanges.mixHairOpacity !== "undefined" &&
        character.mixDye.hairOpacity !== characterChanges.mixHairOpacity) ||
      (faceColorIsDifferent &&
        character.mixDye &&
        typeof character.mixDye.faceOpacity !== "undefined" &&
        typeof characterChanges.mixFaceOpacity !== "undefined" &&
        character.mixDye.faceOpacity !== characterChanges.mixFaceOpacity)
    ) {
      copyCharacter.isChange = true;
    }
  } else {
    copyCharacter.mixDye = undefined;
    // cancel mix color
    if (character.mixDye) {
      copyCharacter.isChange = true;
    }
  }
  return copyCharacter;
};

export default applyChangesCharacter;
