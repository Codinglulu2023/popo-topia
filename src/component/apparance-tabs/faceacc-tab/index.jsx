import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useFaceAccCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const faceaccRef = createRef();

const FaceAccTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [faceacc, dispatch] = useStore("faceacc");
  const { region, version, faceacc: faceaccRegion } = useFaceAccCheck();
  const [currentFaceAcc] = useStore("meta.character.faceacc");
  const [searchParam] = useStore("search.faceacc", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback face accessories if API returns nothing - using correct ID format
  const effectiveFaceAcc =
    faceacc && Array.isArray(faceacc) && faceacc.length > 0
      ? faceacc
      : [
          {
            id: 1012001, // Basic Glasses
            name: "Basic Glasses",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1012002, // Simple Glasses
            name: "Simple Glasses",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1012003, // Face Mask
            name: "Face Mask",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedFaceAcc = effectiveFaceAcc.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "faceacc",
          field: "scrollTop",
          value: faceaccRef?.current?.state?.scrollTop || 0,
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
        currentFaceAcc && currentFaceAcc.id
          ? searchedFaceAcc.findIndex(propEq("id", currentFaceAcc.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedFaceAcc.length, COLUMN_COUNT]);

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
        rowCount={Math.ceil(searchedFaceAcc.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedFaceAcc}
        initialScrollTop={initHeight}
        key={`faceacc-${renderKey}-${faceaccRegion}`}
        ref={faceaccRef}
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

export default memo(FaceAccTab);
