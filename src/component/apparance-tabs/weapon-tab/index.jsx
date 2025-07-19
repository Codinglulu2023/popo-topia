import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { useWeaponCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const weaponRef = createRef();

const WeaponTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [weapons, dispatch] = useStore("weapons");
  const { region, version, weapon: weaponRegion } = useWeaponCheck();
  const [currentWeapon] = useStore("meta.character.weapon");
  const [searchParam] = useStore("search.weapon", { name: "" });
  const [width] = useStore("search.tabWidth");

  const searchedWeapons = weapons.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );

  useEffect(() => {
    return () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "weapon",
          field: "scrollTop",
          value: weaponRef?.current?.state?.scrollTop || 0,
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
      const index =
        currentWeapon && currentWeapon.id
          ? searchedWeapons.findIndex(propEq("id", currentWeapon.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedWeapons.length, COLUMN_COUNT]);

  const renderKey = useMemo(() => Math.random().toString(36).slice(2, 7), []);
  const itemHeight = 95;
  const perWidth = width / COLUMN_COUNT;

  return (
    <div>
      <Search />
      <FixedSizeGrid
        columnCount={COLUMN_COUNT}
        columnWidth={perWidth}
        rowCount={Math.ceil(searchedWeapons.length / COLUMN_COUNT)}
        rowHeight={itemHeight}
        width={width}
        height={350}
        itemData={searchedWeapons}
        initialScrollTop={initHeight}
        key={`${renderKey}-${weaponRegion}`}
        ref={weaponRef}
      >
        {({ columnIndex, rowIndex, data, style }) => {
          const itemIndex = rowIndex * COLUMN_COUNT + columnIndex;
          const item = data[itemIndex];
          return (
            <Image
              data={item}
              style={style}
              rowIndex={rowIndex}
              columnIndex={columnIndex}
              region={region}
              version={version}
              columnCount={COLUMN_COUNT}
            />
          );
        }}
      </FixedSizeGrid>
    </div>
  );
};

export default memo(WeaponTab);
