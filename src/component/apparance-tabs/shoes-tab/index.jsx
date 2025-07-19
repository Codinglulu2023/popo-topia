import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useShoesCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const shoesRef = createRef();

const ShoesTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [shoes, dispatch] = useStore("shoes");
  const { region, version, shoes: shoesRegion } = useShoesCheck();
  const [currentShoes] = useStore("meta.character.shoes");
  const [searchParam] = useStore("search.shoes", { name: "" });
  const [width] = useStore("search.tabWidth");
  const searchedShoes = shoes.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );
  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "shoes",
          field: "scrollTop",
          value: shoesRef?.current?.state?.scrollTop || 0,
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
        currentShoes && currentShoes.id
          ? searchedShoes.findIndex(propEq("id", currentShoes.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedShoes.length, COLUMN_COUNT]);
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
        rowCount={Math.ceil(searchedShoes.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedShoes}
        initialScrollTop={initHeight}
        key={`shoes-${renderKey}-${shoesRegion}`}
        ref={shoesRef}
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

export default memo(ShoesTab);
