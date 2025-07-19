import { Fragment, useCallback, useMemo } from "react";
import { useStore } from "@store";
import { UPDATE_CHARACTER } from "@store/meta";
import { APPEND_HISTORY } from "@store/history";
import { F } from "ramda";
import { withTranslation } from "next-i18next";

import ImageItem from "../../image-item";

const Image = ({ columnIndex, rowIndex, style, data, t }) => {
  const [skinId, dispatch] = useStore("meta.character.skin.id");
  const item = data[columnIndex + 4 * rowIndex] || {};
  const itemId = item.id;
  const itemName = t(item.name);
  const src = `https://maplestory.io/api/${(item && item.region) || "gms"}/${
    (item && item.version) || "214"
  }/character/${itemId || ""}`;
  const isSelected = itemId === skinId;
  const handleChange = useCallback(
    (data) => () => {
      dispatch({ type: UPDATE_CHARACTER, payload: { skin: data } });
      dispatch({
        type: APPEND_HISTORY,
        payload: {
          type: "skin",
          name: item.name,
          translate: true,
          ...data,
        },
      });
    },
    []
  );
  return (
    <ImageItem
      style={style}
      paddingTop={10}
      name={itemName}
      isSelected={isSelected}
      src={src}
      hasItem={!!itemId}
      handleChange={itemId ? handleChange(item) : F}
    />
  );
};

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(Image);
