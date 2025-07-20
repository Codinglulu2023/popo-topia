import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useGlovesCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const glovesRef = createRef();

const GlovesTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [gloves, dispatch] = useStore("gloves");
  const { region, version, gloves: glovesRegion } = useGlovesCheck();
  const [currentGloves] = useStore("meta.character.gloves");
  const [searchParam] = useStore("search.gloves", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback gloves if API returns nothing - using correct ID format
  const effectiveGloves =
    gloves && Array.isArray(gloves) && gloves.length > 0
      ? gloves
      : [
          {
            id: 1082002, // Black Work Gloves
            name: "Black Work Gloves",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1082003, // Work Gloves
            name: "Work Gloves",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1082174, // Pink Work Gloves
            name: "Pink Work Gloves",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedGloves = effectiveGloves.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "gloves",
          field: "scrollTop",
          value: glovesRef?.current?.state?.scrollTop || 0,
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
        currentGloves && currentGloves.id
          ? searchedGloves.findIndex(propEq("id", currentGloves.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedGloves.length, COLUMN_COUNT]);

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
        rowCount={Math.ceil(searchedGloves.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedGloves}
        initialScrollTop={initHeight}
        key={`gloves-${renderKey}-${glovesRegion}`}
        ref={glovesRef}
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

export default memo(GlovesTab);
