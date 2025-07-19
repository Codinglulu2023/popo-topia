import { clone, includes } from "ramda";
const { API_DATA_URL } = require("next/config").default().publicRuntimeConfig;

const characterImage = function characterImage(
  _character,
  dataInformation = {}
) {
  const character = clone(_character);
  // Debug the character object
  console.log("Character for image:", {
    hasSelectedItems: !!character.selectedItems,
    itemTypes: character.selectedItems
      ? Object.keys(character.selectedItems)
      : [],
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

  let itemEntries = Object.values(character.selectedItems)
    .filter((item) => item.id && (item.visible === undefined || item.visible))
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
