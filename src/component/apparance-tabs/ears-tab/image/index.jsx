import { Fragment, useCallback, useMemo } from "react";
import { useStore } from "@store";
import { UPDATE_CHARACTER } from "@store/meta";
import { APPEND_HISTORY } from "@store/history";
import { F } from "ramda";
import { withTranslation } from "next-i18next";

import ImageItem from "../../image-item";

const Image = ({ columnIndex, rowIndex, style, data, t }) => {
  const [{ skin, earsType }, dispatch] = useStore("meta.character");
  const [{ region, version }] = useStore("meta.region");
  const item = data[columnIndex + 4 * rowIndex] || {};
  const itemId = item.id;
  const itemName = t(item.name);
  const src = `https://maplestory.io/api/${
    skin && skin.region
      ? `${skin.region}/${skin.version}`
      : `${region}/${version}`
  }/character/${(skin && skin.id) || 2000}?${
    item.query ? `${item.query}=true` : ""
  }`;
  const isSelected = itemId === earsType;
  const handleChange = useCallback(() => {
    dispatch({ type: UPDATE_CHARACTER, payload: { earsType: itemId } });
    dispatch({
      type: APPEND_HISTORY,
      payload: {
        type: "ears",
        name: item.name,
        id: itemId,
        query: item.query,
        translate: true,
      },
    });
  }, []);
  return (
    <ImageItem
      paddingTop={10}
      style={style}
      name={itemName}
      isSelected={isSelected}
      src={src}
      hasItem={!!itemId}
      handleChange={itemId ? handleChange : F}
    />
  );
};

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(Image);
