import { useCallback } from "react";
import { useStore } from "@store";
import { UPDATE_CHARACTER } from "@store/meta";
import { APPEND_HISTORY } from "@store/history";
import { F } from "ramda";

import ImageItem from "../../image-item";

const Image = ({
  columnIndex,
  rowIndex,
  style,
  data,
  region,
  version,
  columnCount,
}) => {
  const [cape, dispatch] = useStore("meta.character.cape");
  const item = data[columnIndex + columnCount * rowIndex] || {};
  const itemId = item.id;
  const src = `https://maplestory.io/api/${region || "gms"}/${
    version || "214"
  }/item/${itemId || ""}/icon`;
  const isSelected = cape && cape.id && cape.id === itemId;
  const handleChange = useCallback(() => {
    const updateData = {
      id: itemId,
      region,
      version,
    };
    dispatch({
      type: UPDATE_CHARACTER,
      payload: { 
        cape: updateData,
        selectedItems: {
          Cape: updateData, // Capitalize to match structure in character data
        },
      },
    });
    dispatch({
      type: APPEND_HISTORY,
      payload: {
        type: "cape",
        name: item.name,
        ...updateData,
      },
    });
  }, []);
  return (
    <ImageItem
      style={style}
      name={item.name}
      isSelected={isSelected}
      src={src}
      hasItem={!!itemId}
      handleChange={itemId ? handleChange : F}
    />
  );
};

export default Image;