import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useEarringsCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const earringsRef = createRef();

const EarringsTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [earrings, dispatch] = useStore("earrings");
  const { region, version, earrings: earringsRegion } = useEarringsCheck();
  const [currentEarrings] = useStore("meta.character.earrings");
  const [searchParam] = useStore("search.earrings", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback earrings if API returns nothing - using correct ID format
  const effectiveEarrings =
    earrings && Array.isArray(earrings) && earrings.length > 0
      ? earrings
      : [
          {
            id: 1032002, // Silver Earrings
            name: "Silver Earrings",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1032003, // Gold Earrings
            name: "Gold Earrings",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1032004, // Ruby Earrings
            name: "Ruby Earrings",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedEarrings = effectiveEarrings.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "earrings",
          field: "scrollTop",
          value: earringsRef?.current?.state?.scrollTop || 0,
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
        currentEarrings && currentEarrings.id
          ? searchedEarrings.findIndex(propEq("id", currentEarrings.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedEarrings.length, COLUMN_COUNT]);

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
        rowCount={Math.ceil(searchedEarrings.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedEarrings}
        initialScrollTop={initHeight}
        key={`earrings-${renderKey}-${earringsRegion}`}
        ref={earringsRef}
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

export default memo(EarringsTab);
