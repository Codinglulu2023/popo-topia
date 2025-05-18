export const colorRemover = (str) =>
  str
    .replace(
      /Black|Red|Orange|Yellow|Green|Blue|Purple|Brown|黑色|紅色|橘色|黃色|綠色|藍色|紫色|褐色|(|)/g,
      ''
    )
    .trim()

/**
 * formatHairId
 * @description format hair id to generic hair id
 * @param {number|string} id - hair id
 * @return {number|null}
 */
export const formatHairId = (id) => {
  if (!id) return null;
  try {
    const numId = +id;
    if (isNaN(numId)) {
      console.warn('formatHairId: Invalid id format', id);
      return null;
    }
    return Math.floor(numId / 10);
  } catch (error) {
    console.warn('formatHairId: Error processing id', id, error);
    return null;
  }
}

/**
 * changeHairColorId
 * @description change hair id to other color
 * @param {number|string} id - hair id
 * @param {number|string} changeColorId - color id
 * @return {number|null}
 */
export const changeHairColorId = (id, changeColorId) => {
  const baseId = formatHairId(id);
  if (baseId === null) return null;
  
  try {
    const colorId = +changeColorId;
    if (isNaN(colorId) || colorId < 0 || colorId > 9) {
      console.warn('changeHairColorId: Invalid color id range', changeColorId);
      return null;
    }
    return baseId * 10 + colorId;
  } catch (error) {
    console.warn('changeHairColorId: Error processing color id', changeColorId, error);
    return null;
  }
}

/**
 * getHairColorId
 * @description get hair color id
 * @param {number|string} id - hair id
 * @return {number|null}
 */
export const getHairColorId = (id) => {
  if (!id) return null;
  try {
    const numId = +id;
    if (isNaN(numId)) {
      console.warn('getHairColorId: Invalid id format', id);
      return null;
    }
    const colorId = numId % 10;
    if (colorId < 0 || colorId > 9) {
      console.warn('getHairColorId: Invalid color id range', colorId);
      return null;
    }
    return colorId;
  } catch (error) {
    console.warn('getHairColorId: Error processing id', id, error);
    return null;
  }
}

/**
 * groupHair
 * @description Group hair list by their base id and collect color variants
 * @param {Array<Hair>} hairs - Array of hair objects
 * @return {Object} Grouped hair objects by base id
 */
const groupHair = function groupHair(hairs) {
  if (!Array.isArray(hairs)) {
    console.warn('groupHair: Input must be an array');
    return {};
  }

  return hairs.reduce((allHair, hair) => {
    if (!hair || !hair.id || !hair.name) {
      console.warn('groupHair: Invalid hair object', hair);
      return allHair;
    }

    try {
      const groupId = formatHairId(hair.id);
      const colorType = getHairColorId(hair.id);

      if (!allHair[groupId]) {
        allHair[groupId] = {
          id: groupId,
          colors: {},
          name: colorRemover(hair.name),
        };
      }

      allHair[groupId].colors[colorType] = hair;
      return allHair;
    } catch (error) {
      console.warn('groupHair: Error processing hair', hair, error);
      return allHair;
    }
  }, {});
}

export default groupHair
