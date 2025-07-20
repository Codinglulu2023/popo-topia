import getConfig from "next/config";
import { prop } from "ramda";

const { API_DATA_URL } = getConfig().publicRuntimeConfig;

const toJson = (d) => d.json();

export const APIGetWz = () =>
  fetch(`${API_DATA_URL}/api/wz`)
    .then(toJson)
    .then((data) =>
      data.reduce((allWz, wz) => {
        if (wz.isReady) {
          allWz[wz.region] = { region: wz.region, version: wz.mapleVersionId };
        }
        return allWz;
      }, {})
    );

export const APIGetHair = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Character&overallCategoryFilter=Equip&subCategoryFilter=Hair`
  ).then(toJson);

export const APIGetFace = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Character&overallCategoryFilter=Equip&subCategoryFilter=Face`
  ).then(toJson);

export const APIGetHat = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Hat`
  )
    .then(toJson)
    .then((data) => data.filter(prop("isCash")));

export const APIGetCloth = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Overall`
  )
    .then(toJson)
    .then((data) => data.filter(prop("isCash")));

export const APIGetShoes = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Shoes`
  )
    .then(toJson)
    .then((data) => data.filter(prop("isCash")));

export const APIGetGloves = ({ region, version }) => {
  console.log("APIGetGloves called with:", { region, version });

  // Try two different approaches to get gloves
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Gloves`,
    },

    // Approach 2: Using ID range specific to gloves
    {
      name: "ID range approach",
      // Try other common ID ranges for gloves
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1082000-1082999`,
    },
  ];

  console.log("Trying multiple approaches to fetch gloves...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only gloves based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1082 (gloves)
          const glovesItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1082");
          });

          console.log(
            `ID range approach filtered to ${glovesItems.length} gloves items`
          );
          return glovesItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(`Combined total of ${allItems.length} unique gloves items`);

      if (allItems.length === 0) {
        console.warn("No gloves found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All gloves API approaches failed:", error);
      return [];
    });
};

export const APIGetPet = ({ region, version }) =>
  fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Pet&overallCategoryFilter=Cash`
  ).then(toJson);

export const APIGetCape = ({ region, version }) => {
  return fetch(
    `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Cape`
  )
    .then(toJson)
    .then((data) => data.filter(prop("isCash")))
    .catch((error) => {
      console.error("Failed to fetch capes:", error);
      return []; // Return empty array instead of fallback data
    });
};

// Weapon ID prefixes for filtering
const weaponIdPrefixes = [
  "130", // One-Handed Swords
  "131", // One-Handed Axes
  "132", // One-Handed Blunt Weapons
  "133", // Daggers
  "137", // Wands
  "138", // Staffs
  "140", // Two-Handed Swords
  "141", // Two-Handed Axes
  "142", // Two-Handed Blunt Weapons
  "143", // Spears
  "144", // Pole Arms
  "145", // Bows
  "146", // Crossbows
  "147", // Claws
  "148", // Knuckles
  "149", // Guns
  "170", // Cash Weapons
];

export const APIGetShields = ({ region, version }) => {
  console.log("APIGetShields called with:", { region, version });

  // Try two different approaches to get shields
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Shield`,
    },

    // Approach 2: Using ID range specific to shields
    {
      name: "ID range approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1092000-1092999`,
    },
  ];

  console.log("Trying multiple approaches to fetch shields...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only shields based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1092 (shields)
          const shieldsItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1092");
          });

          console.log(
            `ID range approach filtered to ${shieldsItems.length} shields items`
          );
          return shieldsItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(`Combined total of ${allItems.length} unique shields items`);

      if (allItems.length === 0) {
        console.warn("No shields found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All shields API approaches failed:", error);
      return [];
    });
};

export const APIGetRings = ({ region, version }) => {
  console.log("APIGetRings called with:", { region, version });

  // Try two different approaches to get rings
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Ring`,
    },

    // Approach 2: Using ID range specific to rings
    {
      name: "ID range approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1112000-1112999`,
    },
  ];

  console.log("Trying multiple approaches to fetch rings...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only rings based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1112 (rings)
          const ringsItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1112");
          });

          console.log(
            `ID range approach filtered to ${ringsItems.length} rings items`
          );
          return ringsItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(`Combined total of ${allItems.length} unique rings items`);

      if (allItems.length === 0) {
        console.warn("No rings found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All rings API approaches failed:", error);
      return [];
    });
};

export const APIGetEyeAcc = ({ region, version }) => {
  console.log("APIGetEyeAcc called with:", { region, version });

  // Try two different approaches to get eye accessories
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Eye`,
    },

    // Approach 2: Using ID range specific to eye accessories
    {
      name: "ID range approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1022000-1022999`,
    },
  ];

  console.log("Trying multiple approaches to fetch eye accessories...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only eye accessories based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1022 (eye accessories)
          const eyeAccItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1022");
          });

          console.log(
            `ID range approach filtered to ${eyeAccItems.length} eye accessory items`
          );
          return eyeAccItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(
        `Combined total of ${allItems.length} unique eye accessory items`
      );

      if (allItems.length === 0) {
        console.warn("No eye accessories found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All eye accessory API approaches failed:", error);
      return [];
    });
};

export const APIGetFaceAcc = ({ region, version }) => {
  console.log("APIGetFaceAcc called with:", { region, version });

  // Try two different approaches to get face accessories
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Face`,
    },

    // Approach 2: Using ID range specific to face accessories
    {
      name: "ID range approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1012000-1012999`,
    },
  ];

  console.log("Trying multiple approaches to fetch face accessories...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only face accessories based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1012 (face accessories)
          const faceAccItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1012");
          });

          console.log(
            `ID range approach filtered to ${faceAccItems.length} face accessory items`
          );
          return faceAccItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(
        `Combined total of ${allItems.length} unique face accessory items`
      );

      if (allItems.length === 0) {
        console.warn("No face accessories found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All face accessory API approaches failed:", error);
      return [];
    });
};

export const APIGetEarrings = ({ region, version }) => {
  console.log("APIGetEarrings called with:", { region, version });

  // Try two different approaches to get earrings
  const approaches = [
    // Approach 1: Using category filters
    {
      name: "category filter approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&categoryFilter=Armor&overallCategoryFilter=Equip&subCategoryFilter=Earrings`,
    },

    // Approach 2: Using ID range specific to earrings
    {
      name: "ID range approach",
      url: `${API_DATA_URL}/api/${region}/${version}/item/?&id=1032000-1032999`,
    },
  ];

  console.log("Trying multiple approaches to fetch earrings...");

  // Create promises for each approach
  const approachPromises = approaches.map((approach) => {
    console.log(`Trying approach "${approach.name}" with URL: ${approach.url}`);

    return fetch(approach.url)
      .then(toJson)
      .then((data) => {
        console.log(
          `Approach "${approach.name}" returned ${data ? data.length : 0} items`
        );

        // Filter for cash items if needed
        const filteredData =
          approach.name === "category filter approach"
            ? data.filter(prop("isCash"))
            : data;

        console.log(
          `After filtering, approach "${approach.name}" has ${
            filteredData ? filteredData.length : 0
          } items`
        );

        // If ID range approach, filter items to include only earrings based on their ID
        if (approach.name === "ID range approach" && filteredData) {
          // Filter to only include items with IDs that start with 1032 (earrings)
          const earringsItems = filteredData.filter((item) => {
            if (!item || !item.id) return false;
            const idStr = item.id.toString();
            return idStr.startsWith("1032");
          });

          console.log(
            `ID range approach filtered to ${earringsItems.length} earrings items`
          );
          return earringsItems;
        }

        return filteredData || [];
      })
      .catch((error) => {
        console.error(`Approach "${approach.name}" failed:`, error);
        return [];
      });
  });

  // Execute all promises in parallel and use the approach that returns the most items
  return Promise.all(approachPromises)
    .then((results) => {
      // Combine all unique items from both approaches
      const allItems = [...results[0]];

      // Add items from second approach that aren't already in the list
      results[1].forEach((item) => {
        if (!allItems.some((existing) => existing.id === item.id)) {
          allItems.push(item);
        }
      });

      console.log(`Combined total of ${allItems.length} unique earrings items`);

      if (allItems.length === 0) {
        console.warn("No earrings found from any approach");
      }

      return allItems;
    })
    .catch((error) => {
      console.error("All earrings API approaches failed:", error);
      return [];
    });
};

export const APIGetWeapon = ({ region, version }) => {
  console.log(`Fetching only weapon items for ${region}/${version}...`);

  // Fetch items by ID range - weapon IDs in MapleStory typically follow specific ranges
  const url = `${API_DATA_URL}/api/${region}/${version}/item/?&id=1302000-1492000`;

  return fetch(url)
    .then(toJson)
    .then((data) => {
      console.log(`Raw data contains ${data ? data.length : 0} items`);

      if (!data || !Array.isArray(data) || data.length === 0) {
        console.warn("No items returned from API");
        return []; // Return empty array instead of fallback data
      }

      // Convert IDs to strings for prefix matching and filter
      const weaponItems = data.filter((item) => {
        if (!item || !item.id) return false;

        const idStr = item.id.toString();
        return weaponIdPrefixes.some((prefix) => idStr.startsWith(prefix));
      });

      console.log(`Filtered down to ${weaponItems.length} weapon items`);

      if (weaponItems.length === 0) {
        console.warn("No weapon items found after filtering");
        return []; // Return empty array instead of fallback data
      }

      return weaponItems;
    })
    .catch((error) => {
      console.error("Failed to fetch weapons:", error);
      return []; // Return empty array instead of fallback data
    });
};
