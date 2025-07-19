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

  useEffect(() => {
    () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "shoes",
          field: "scrollTop",
          value: shoesRef?.current?.state?.scrollTop || 0,
        },
      });
    };
  }, []);

  const COLUMN_COUNT = width < 480 ? 4 : 5;
  const initHeight = useMemo(() => {
    if (searchParam.scrollTop && isFirstRender) {
      updateFirstRender(false);
      return searchParam.scrollTop;
    } else {
      const index = searchedShoes.findIndex(
        propEq("id", currentShoes.id)
      );
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedShoes.length, COLUMN_COUNT]);

  const renderKey = useMemo(() => Math.random().toString(36).slice(2, 7), []);
  const itemHeight = 95;
  const perWidth = width / COLUMN_COUNT;

  return (
    <>
      <Search />
      <FixedSizeGrid
        columnCount={COLUMN_COUNT}
        columnWidth={perWidth}
        rowCount={Math.ceil(searchedShoes.length / COLUMN_COUNT)}
        rowHeight={itemHeight}
        width={width}
        height={350}
        itemData={searchedShoes}
        initialScrollTop={initHeight}
        key={`${renderKey}-${shoesRegion}`}
        ref={shoesRef}
      >
        {({ columnIndex, rowIndex, data, style }) => {
          const itemIndex = rowIndex * COLUMN_COUNT + columnIndex;
          const item = data[itemIndex];
          return (
            <Image
              data={item}
              rowIndex={rowIndex}
              columnIndex={columnIndex}
              style={style}
              region={region}
              version={version}
              columnCount={COLUMN_COUNT}
            />
          );
        }}
      </FixedSizeGrid>
    </>
  );
};

export default memo(ShoesTab);
