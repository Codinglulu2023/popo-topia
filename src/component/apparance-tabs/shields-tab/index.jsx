import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useShieldsCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const shieldsRef = createRef();

const ShieldsTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [shields, dispatch] = useStore("shields");
  const { region, version, shields: shieldsRegion } = useShieldsCheck();
  const [currentShields] = useStore("meta.character.shields");
  const [searchParam] = useStore("search.shields", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback shields if API returns nothing - using correct ID format
  const effectiveShields =
    shields && Array.isArray(shields) && shields.length > 0
      ? shields
      : [
          {
            id: 1092001, // Basic Shield
            name: "Basic Shield",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1092002, // Wooden Shield
            name: "Wooden Shield",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1092003, // Metal Shield
            name: "Metal Shield",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedShields = effectiveShields.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "shields",
          field: "scrollTop",
          value: shieldsRef?.current?.state?.scrollTop || 0,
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
        currentShields && currentShields.id
          ? searchedShields.findIndex(propEq("id", currentShields.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedShields.length, COLUMN_COUNT]);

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
        rowCount={Math.ceil(searchedShields.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedShields}
        initialScrollTop={initHeight}
        key={`shields-${renderKey}-${shieldsRegion}`}
        ref={shieldsRef}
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

export default memo(ShieldsTab);
