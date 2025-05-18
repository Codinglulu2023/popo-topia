export const colorRemover = (str) =>
  str
    .replace(
      /Black|Red|Orange|Yellow|Green|Blue|Purple|Brown|黑色|紅色|橘色|黃色|綠色|藍色|紫色|褐色|(|)/g,
      ''
    )
    .trim()

/**
 * formatFaceId
 * @description format face id to generic face id
 * @param {number|string} id - face id
 * @return {number|null}
 * @example
 *  formatFaceId(20000) // -> 2000
 *  formatFaceId(24503) // -> 2450
 */
export const formatFaceId = (id) => {
  if (!id) return null;
  try {
    const numId = +id;
    if (isNaN(numId)) {
      console.warn('formatFaceId: Invalid id format', id);
      return null;
    }
    return Math.floor(numId / 10);
  } catch (error) {
    console.warn('formatFaceId: Error processing id', id, error);
    return null;
  }
}

/**
 * changeFaceColorId
 * @description change face id to other color
 * @param {number|string} id - face id
 * @param {number|string} changeColorId - color id
 * @return {number|null}
 * @example
 *  changeFaceColorId(20000, 2) // -> 20002
 *  changeFaceColorId(24503, 4) // -> 24504
 */
export const changeFaceColorId = (id, changeColorId) => {
  const baseId = formatFaceId(id);
  if (baseId === null) return null;
  
  try {
    const colorId = +changeColorId;
    if (isNaN(colorId) || colorId < 0 || colorId > 9) {
      console.warn('changeFaceColorId: Invalid color id range', changeColorId);
      return null;
    }
    return baseId * 10 + colorId;
  } catch (error) {
    console.warn('changeFaceColorId: Error processing color id', changeColorId, error);
    return null;
  }
}

/**
 * getFaceColorId
 * @description get face color id
 * @param {number|string} id - face id
 * @return {number|null}
 * @example
 *  getFaceColorId(20000) // -> 0
 *  getFaceColorId(24503) // -> 3
 */
export const getFaceColorId = (id) => {
  if (!id) return null;
  try {
    const numId = +id;
    if (isNaN(numId)) {
      console.warn('getFaceColorId: Invalid id format', id);
      return null;
    }
    const colorId = numId % 10;
    if (colorId < 0 || colorId > 9) {
      console.warn('getFaceColorId: Invalid color id range', colorId);
      return null;
    }
    return colorId;
  } catch (error) {
    console.warn('getFaceColorId: Error processing id', id, error);
    return null;
  }
}

/**
 * groupFace
 * @description Group face list by their base id and collect color variants
 * @param {Array<Object>} faces - Array of face objects
 * @return {Object} Grouped face objects by base id
 */
const groupFace = function groupFace(faces) {
  if (!Array.isArray(faces)) {
    console.warn('groupFace: Input must be an array')
    return {}
  }

  return faces.reduce((allFace, currentFace) => {
    if (!currentFace || !currentFace.id || !currentFace.name) {
      console.warn('groupFace: Invalid face object', currentFace)
      return allFace
    }

    try {
      const groupId = formatFaceId(currentFace.id)
      const colorType = getFaceColorId(currentFace.id)

      if (!allFace[groupId]) {
        allFace[groupId] = {
          id: groupId,
          colors: {},
          name: colorRemover(currentFace.name),
        }
      }

      allFace[groupId].colors[colorType] = currentFace
      return allFace
    } catch (error) {
      console.warn('groupFace: Error processing face', currentFace, error)
      return allFace
    }
  }, {})
}

export default groupFace
