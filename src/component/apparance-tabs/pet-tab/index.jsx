import { memo, useMemo, useState, useEffect, createRef } from "react";
import { useStore } from "@store";

/* action */
import { SEARCH_UPDATE } from "@store/search";

/* components */
import { FixedSizeGrid } from "react-window";
import Search from "./search";
import Image from "./image";

/* hooks */
import { usePetCheck } from "@hooks/use-check-data";

/* utils */
import { propEq } from "ramda";

const petRef = createRef();

const PetTab = () => {
  const [isFirstRender, updateFirstRender] = useState(true);
  const [pets, dispatch] = useStore("pet");
  const { region, version, pet: petRegion } = usePetCheck();
  const [currentPet] = useStore("meta.character.pet");
  const [searchParam] = useStore("search.pet", { name: "" });
  const [width] = useStore("search.tabWidth");
  const searchedPets = pets.filter(
    ({ name = "", requiredGender }) =>
      name.toUpperCase().indexOf((searchParam.name || "").toUpperCase()) !== -1
  );
  useEffect(
    () => () => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "pet",
          field: "scrollTop",
          value: petRef?.current?.state?.scrollTop || 0,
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
        currentPet && currentPet.id
          ? searchedPets.findIndex(propEq("id", currentPet.id))
          : -1;
      return index !== -1 ? (Math.floor(index / COLUMN_COUNT) - 1) * 95 : 0;
    }
  }, [searchedPets.length, COLUMN_COUNT]);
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
        rowCount={Math.ceil(searchedPets.length / COLUMN_COUNT)}
        rowHeight={95}
        width={width}
        height={350}
        itemData={searchedPets}
        initialScrollTop={initHeight}
        key={`pet-${renderKey}-${petRegion}`}
        ref={petRef}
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

export default memo(PetTab);
