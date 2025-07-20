import { clone, includes } from "ramda";
const { API_DATA_URL } = require("next/config").default().publicRuntimeConfig;

const characterImage = function characterImage(
  _character,
  dataInformation = {}
) {
  const character = clone(_character);
  // Debug the character object with more details
  console.log("Character for image:", {
    hasSelectedItems: !!character.selectedItems,
    itemTypes: character.selectedItems
      ? Object.keys(character.selectedItems)
      : [],
    gloves: character.selectedItems && character.selectedItems.gloves,
    Gloves: character.selectedItems && character.selectedItems.Gloves,
    selectedGloves: character.gloves,
    hasPet: character.selectedItems && !!character.selectedItems.Pet,
    petInfo:
      character.selectedItems && character.selectedItems.Pet
        ? {
            id: character.selectedItems.Pet.id,
            region: character.selectedItems.Pet.region,
            version: character.selectedItems.Pet.version,
          }
        : null,
  });

  // Log the entire selectedItems object
  console.log(
    "Full selectedItems structure:",
    JSON.stringify(character.selectedItems, null, 2)
  );

  let itemEntries = Object.values(character.selectedItems)
    .filter((item) => {
      const hasId = item && item.id && item.id !== "";
      const isVisible = item.visible === undefined || item.visible;
      console.log("Item filtering:", { item, hasId, isVisible });
      return hasId && isVisible;
    })
    .map((item) => {
      // Create a new object to avoid modifying the original
      let itemEntry = { itemId: Number(item.id) };

      // Check if this is a pet item and mark it specially
      if (item === character.selectedItems.Pet) {
        console.log("Adding pet to itemEntries:", item.id);
        itemEntry.itemCategory = "Pet"; // Mark this as a pet item
        // Include additional flags that might be needed for pets
        itemEntry.pet = true;
      }

      if (
        (item.id >= 20000 && item.id < 30000) ||
        (item.id >= 1010000 && item.id < 1020000)
      )
        itemEntry.animationName = character.emotion;
      if (item.region && item.region.toLowerCase() != "gms")
        itemEntry.region = item.region;
      if (item.version && item.version.toLowerCase() != "latest")
        itemEntry.version = item.version;
      // ignore other property
      //  if (item.hue) itemEntry.hue = item.hue
      //  if (item.saturation != 1) itemEntry.saturation = item.saturation
      //  if (item.contrast != 1) itemEntry.contrast = item.contrast
      //  if (item.brightness != 1) itemEntry.brightness = item.brightness
      // keep transformation and alpha
      if (item.alpha != 1) itemEntry.alpha = item.alpha;
      if (item.islot) itemEntry.islot = item.islot;
      if (item.vslot) itemEntry.vslot = item.vslot;

      return itemEntry;
    });
  let itemEntriesPayload = JSON.stringify([...itemEntries]);
  itemEntriesPayload = encodeURIComponent(
    itemEntriesPayload.substr(1, itemEntriesPayload.length - 2)
  );

  // Process cape item if present (make sure it's visible)
  if (
    character.selectedItems &&
    character.selectedItems.Cape &&
    character.selectedItems.Cape.id
  ) {
    // Debug cape info
    console.log("Cape found, ID:", character.selectedItems.Cape.id);
  }

  // Add gloves to the payload if they exist
  const glovesItem =
    character.selectedItems &&
    (character.selectedItems.Gloves || character.selectedItems.gloves);

  if (glovesItem && glovesItem.id && glovesItem.id !== "") {
    // Check if gloves already included
    const hasGloves = itemEntries.some(
      (item) => item.itemId === Number(glovesItem.id)
    );

    if (!hasGloves) {
      // Add gloves to item entries
      itemEntries.push({
        itemId: Number(glovesItem.id),
        region: glovesItem.region || "GMS",
        version: glovesItem.version || "228",
        itemCategory: "Glove",
        islot: "Gv",
        vslot: "GvH",
      });
    }
  }

  // Add earrings to the payload if they exist
  const earringsItem =
    character.selectedItems &&
    (character.selectedItems.Earrings || character.selectedItems.earrings);

  if (earringsItem && earringsItem.id && earringsItem.id !== "") {
    // Check if earrings already included
    const hasEarrings = itemEntries.some(
      (item) => item.itemId === Number(earringsItem.id)
    );

    if (!hasEarrings) {
      // Add earrings to item entries
      itemEntries.push({
        itemId: Number(earringsItem.id),
        region: earringsItem.region || "GMS",
        version: earringsItem.version || "228",
        itemCategory: "Accessory",
        islot: "Ae", // Ear accessory slot
        vslot: "AeH", // Ear accessory visible slot
      });
    }
  }

  // Add rings to the payload if they exist
  const ringsItem =
    character.selectedItems &&
    (character.selectedItems.Rings || character.selectedItems.rings);

  if (ringsItem && ringsItem.id && ringsItem.id !== "") {
    // Check if rings already included
    const hasRings = itemEntries.some(
      (item) => item.itemId === Number(ringsItem.id)
    );

    if (!hasRings) {
      // Add rings to item entries
      itemEntries.push({
        itemId: Number(ringsItem.id),
        region: ringsItem.region || "GMS",
        version: ringsItem.version || "228",
        itemCategory: "Accessory",
        islot: "Ri", // Ring slot
        vslot: "RiH", // Ring visible slot
      });
    }
  }

  // Add shields to the payload if they exist
  const shieldsItem =
    character.selectedItems &&
    (character.selectedItems.Shields || character.selectedItems.shields);

  if (shieldsItem && shieldsItem.id && shieldsItem.id !== "") {
    // Check if shields already included
    const hasShields = itemEntries.some(
      (item) => item.itemId === Number(shieldsItem.id)
    );

    if (!hasShields) {
      // Add shields to item entries
      itemEntries.push({
        itemId: Number(shieldsItem.id),
        region: shieldsItem.region || "GMS",
        version: shieldsItem.version || "228",
        itemCategory: "Weapon",
        islot: "Si", // Shield slot
        vslot: "SiH", // Shield visible slot
      });
    }
  }

  // Add face accessories to the payload if they exist
  const faceAccItem =
    character.selectedItems &&
    (character.selectedItems.FaceAccessory || character.selectedItems.faceacc);

  if (faceAccItem && faceAccItem.id && faceAccItem.id !== "") {
    // Check if face accessories already included
    const hasFaceAcc = itemEntries.some(
      (item) => item.itemId === Number(faceAccItem.id)
    );

    if (!hasFaceAcc) {
      // Add face accessories to item entries
      itemEntries.push({
        itemId: Number(faceAccItem.id),
        region: faceAccItem.region || "GMS",
        version: faceAccItem.version || "228",
        itemCategory: "Accessory",
        islot: "Af", // Face accessory slot
        vslot: "AfH", // Face accessory visible slot
      });
    }
  }

  // Add eye accessories to the payload if they exist
  const eyeAccItem =
    character.selectedItems &&
    (character.selectedItems.EyeAccessory || character.selectedItems.eyeacc);

  if (eyeAccItem && eyeAccItem.id && eyeAccItem.id !== "") {
    // Check if eye accessories already included
    const hasEyeAcc = itemEntries.some(
      (item) => item.itemId === Number(eyeAccItem.id)
    );

    if (!hasEyeAcc) {
      // Add eye accessories to item entries
      itemEntries.push({
        itemId: Number(eyeAccItem.id),
        region: eyeAccItem.region || "GMS",
        version: eyeAccItem.version || "228",
        itemCategory: "Accessory",
        islot: "Ay", // Eye accessory slot
        vslot: "AyH", // Eye accessory visible slot
      });
    }
  }

  // Create the payload from all item entries
  itemEntriesPayload = JSON.stringify([...itemEntries]);
  itemEntriesPayload = encodeURIComponent(
    itemEntriesPayload.substr(1, itemEntriesPayload.length - 2)
  );

  // Check if there's a pet and build appropriate URL
  let baseUrl = `${API_DATA_URL}/api/character/${itemEntriesPayload}/${
    character.action || "stand1"
  }/${
    character.animating ? "animated" : character.frame || "0"
  }?showears=${!!character.mercEars}&showLefEars=${!!character.illiumEars}&showHighLefEars=${!!character.highFloraEars}&resize=${
    dataInformation.resize || 1
  }&name=&flipX=${!!character.flipX}&renderMode=${
    includes(character.action, ["ladder", "rope"]) ? "2" : "1"
  }`;

  // Add the pet directly to URL in a format MapleStory.io might expect
  if (
    character.selectedItems &&
    character.selectedItems.Pet &&
    character.selectedItems.Pet.id
  ) {
    // Various ways to add pet parameter, try each one to see what works
    console.log("Pet found, ID:", character.selectedItems.Pet.id);

    // Try with petId parameter (format 1)
    return `${baseUrl}&petId=${character.selectedItems.Pet.id}`;
  }

  return baseUrl;
};

export default characterImage;
