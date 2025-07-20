import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useEyeAccCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const eyeaccRef = createRef();

const EyeAccTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [eyeacc, dispatch] = useStore("eyeacc");
  const { region, version, eyeacc: eyeaccRegion } = useEyeAccCheck();
  const [currentEyeAcc] = useStore("meta.character.eyeacc");
  const [searchParam] = useStore("search.eyeacc", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback eye accessories if API returns nothing - using correct ID format
  const effectiveEyeAcc =
    eyeacc && Array.isArray(eyeacc) && eyeacc.length > 0
      ? eyeacc
      : [
          {
            id: 1022001, // Basic Glasses
            name: "Basic Glasses",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1022002, // Black-Rimmed Glasses
            name: "Black-Rimmed Glasses",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1022003, // Round Glasses
            name: "Round Glasses",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedEyeAcc = effectiveEyeAcc.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "eyeacc",
          field: "scrollTop",
          value: eyeaccRef?.current?.state?.scrollTop || 0,
        },
      });
    },
    []
  );

  const COLUMN_COUNT = width < 400 ? 4 : 5;
  const initHeight = useMemo(() => {
    if (searchParam.scrollTop && isFirstRender) {
      updateFirstRender(false);
      return searchParam.scrollTop;
    } else {
      const index =
        currentEyeAcc && currentEyeAcc.id
          ? searchedEyeAcc.findIndex(propEq("id", currentEyeAcc.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedEyeAcc.length, COLUMN_COUNT]);

  const renderKey = useMemo(
    () => Math.random().toString(36).slice(2, 7),
    [initHeight]
  );

  const perWidth = width / COLUMN_COUNT;

  return (
    <div>
      <Search />

      <FixedSizeGrid
        columnCount={COLUMN_COUNT}
        columnWidth={perWidth}
        rowCount={Math.ceil(searchedEyeAcc.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedEyeAcc}
        initialScrollTop={initHeight}
        key={`eyeacc-${renderKey}-${eyeaccRegion}`}
        ref={eyeaccRef}
      >
        {({ columnIndex, rowIndex, data, style }) => {
          return (
            <Image
              {...{
                data,
                style,
                columnIndex,
                rowIndex,
                region,
                version,
                columnCount: COLUMN_COUNT,
              }}
            />
          );
        }}
      </FixedSizeGrid>
    </div>
  );
};

export default memo(EyeAccTab);
