import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useRingsCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const ringsRef = createRef();

const RingsTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [rings, dispatch] = useStore("rings");
  const { region, version, rings: ringsRegion } = useRingsCheck();
  const [currentRings] = useStore("meta.character.rings");
  const [searchParam] = useStore("search.rings", { name: "" });
  const [width] = useStore("search.tabWidth");

  // Add basic fallback rings if API returns nothing - using correct ID format
  const effectiveRings =
    rings && Array.isArray(rings) && rings.length > 0
      ? rings
      : [
          {
            id: 1112001, // Silver Ring
            name: "Silver Ring",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1112002, // Gold Ring
            name: "Gold Ring",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
          {
            id: 1112003, // Emerald Ring
            name: "Emerald Ring",
            requiredGender: 0,
            version: version || "228",
            region: region || "GMS",
          },
        ];

  // Filter based on search
  const searchedRings = effectiveRings.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "rings",
          field: "scrollTop",
          value: ringsRef?.current?.state?.scrollTop || 0,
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
        currentRings && currentRings.id
          ? searchedRings.findIndex(propEq("id", currentRings.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedRings.length, COLUMN_COUNT]);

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
        rowCount={Math.ceil(searchedRings.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedRings}
        initialScrollTop={initHeight}
        key={`rings-${renderKey}-${ringsRegion}`}
        ref={ringsRef}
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

export default memo(RingsTab);
