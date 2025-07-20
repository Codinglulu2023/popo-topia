import { useEffect } from "react";
import { useStore } from "@store";

/* api */
import {
  APIGetHair,
  APIGetFace,
  APIGetHat,
  APIGetCloth,
  APIGetShoes,
  APIGetPet,
  APIGetWeapon,
  APIGetCape,
  APIGetGloves,
  APIGetEarrings,
  APIGetRings,
  APIGetShields,
  APIGetFaceAcc,
  APIGetEyeAcc,
} from "@api";

/* action */
import { HAIR_INITIAL } from "@store/hair";
import { FACE_INITIAL } from "@store/face";
import { HAT_INITIAL } from "@store/hat";
import { OVERALL_INITIAL } from "@store/overall";
import { SHOES_INITIAL } from "@store/shoes";
import { PET_INITIAL } from "@store/pet";
import { WEAPON_INIT } from "@store/weapon";
import { CAPE_INIT } from "@store/cape";
import { GLOVES_INITIAL } from "@store/gloves";
import { EARRINGS_INITIAL } from "@store/earrings";
import { RINGS_INITIAL } from "@store/rings";
import { SHIELDS_INITIAL } from "@store/shields";
import { FACEACC_INITIAL } from "@store/faceacc";
import { EYEACC_INITIAL } from "@store/eyeacc";
import { CHANGE_DATA_REGION, UPDATE_CHARACTER } from "@store/meta";

/* utils */
import groupHair from "@utils/group-hair";
import groupFace from "@utils/group-face";
import { identity } from "ramda";

const mapping = {
  hair: { api: APIGetHair, action: HAIR_INITIAL, grouper: groupHair },
  face: { api: APIGetFace, action: FACE_INITIAL, grouper: groupFace },
  hat: { api: APIGetHat, action: HAT_INITIAL, grouper: identity },
  overall: { api: APIGetCloth, action: OVERALL_INITIAL, grouper: identity },
  shoes: { api: APIGetShoes, action: SHOES_INITIAL, grouper: identity },
  pet: { api: APIGetPet, action: PET_INITIAL, grouper: identity },
  weapon: { api: APIGetWeapon, action: WEAPON_INIT, grouper: identity },
  cape: { api: APIGetCape, action: CAPE_INIT, grouper: identity },
  gloves: { api: APIGetGloves, action: GLOVES_INITIAL, grouper: identity },
  earrings: {
    api: APIGetEarrings,
    action: EARRINGS_INITIAL,
    grouper: identity,
  },
  rings: {
    api: APIGetRings,
    action: RINGS_INITIAL,
    grouper: identity,
  },
  shields: {
    api: APIGetShields,
    action: SHIELDS_INITIAL,
    grouper: identity,
  },
  faceacc: {
    api: APIGetFaceAcc,
    action: FACEACC_INITIAL,
    grouper: identity,
  },
  eyeacc: {
    api: APIGetEyeAcc,
    action: EYEACC_INITIAL,
    grouper: identity,
  },
};

const useCheckData = (field) => {
  const APIGetData = mapping[field].api;
  const DATA_ACTION = mapping[field].action;
  const dataGruoper = mapping[field].grouper;
  return () => {
    console.log(`useCheckData for ${field} called`);
    const [regionData, dispatch] = useStore("meta.region");
    const { region, version, [field]: fieldRegion } = regionData;
    console.log(`Region data for ${field}:`, { region, version, fieldRegion });

    const [store] = useStore(field);
    console.log(`Current ${field} store:`, store);

    const [characterData] = useStore(`meta.character.${field}`, {});
    console.log(`Character ${field} data:`, characterData);

    useEffect(() => {
      console.log(
        `useEffect running for ${field} with region=${region}, version=${version}`
      );
      // Load data if we don't have any data yet or if the region has changed
      if (
        region &&
        version &&
        (!store || Object.keys(store).length === 0 || region !== fieldRegion)
      ) {
        console.log(`Loading ${field} data from API...`);
        APIGetData({ region, version })
          .then((data) => {
            console.log(`Received ${field} data from API:`, data);
            const groupedData = dataGruoper(data);
            console.log(`Grouped ${field} data:`, groupedData);

            dispatch({
              type: DATA_ACTION,
              payload: groupedData,
            });
            console.log(`Dispatched ${DATA_ACTION} for ${field}`);

            dispatch({
              type: CHANGE_DATA_REGION,
              payload: {
                field,
                region,
              },
            });
            console.log(`Updated region for ${field} to ${region}`);

            // If no color is selected and we have data, set default color to black (0)
            if (!characterData.colorId && Object.keys(groupedData).length > 0) {
              dispatch({
                type: UPDATE_CHARACTER,
                payload: {
                  [field]: {
                    colorId: "0",
                    region,
                    version,
                  },
                  [`mix${
                    field.charAt(0).toUpperCase() + field.slice(1)
                  }ColorId`]: "0",
                },
              });
              console.log(`Set default color for ${field}`);
            }
          })
          .catch((error) => {
            console.error(`Error loading ${field} data:`, error);
          });
      } else {
        console.log(
          `Skipping ${field} data load - already loaded or no region/version`
        );
      }
    }, [region, version, store]);

    return regionData;
  };
};

export const useHairCheck = useCheckData("hair");
export const useFaceCheck = useCheckData("face");
export const useHatCheck = useCheckData("hat");
export const useOverallCheck = useCheckData("overall");
export const useShoesCheck = useCheckData("shoes");
export const usePetCheck = useCheckData("pet");
export const useWeaponCheck = useCheckData("weapon");
export const useCapeCheck = useCheckData("cape");
export const useGlovesCheck = useCheckData("gloves");
export const useEarringsCheck = useCheckData("earrings");
export const useRingsCheck = useCheckData("rings");
export const useShieldsCheck = useCheckData("shields");
export const useFaceAccCheck = useCheckData("faceacc");
export const useEyeAccCheck = useCheckData("eyeacc");

export default useCheckData;
