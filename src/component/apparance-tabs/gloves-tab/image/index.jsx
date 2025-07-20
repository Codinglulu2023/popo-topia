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
  const [gloves, dispatch] = useStore("meta.character.gloves");

  // Calculate the index in the data array
  const dataIndex = columnIndex + columnCount * rowIndex;

  // Get the item from the data array
  const item = data && data.length > dataIndex ? data[dataIndex] : {};

  const itemId = item ? item.id : null;

  // Construct the image URL
  const src = `https://maplestory.io/api/${region || "gms"}/${
    version || "214"
  }/item/${itemId || ""}/icon`;

  const isSelected = gloves && gloves.id && gloves.id === itemId;
  const handleChange = useCallback(() => {
    const updateData = {
      id: itemId,
      region,
      version,
    };

    // Simple update with the basic necessary fields
    dispatch({
      type: UPDATE_CHARACTER,
      payload: {
        // Update meta.character.gloves property
        gloves: updateData,
        // Update selectedItems for renderer
        selectedItems: {
          Gloves: updateData,
        },
      },
    });
    dispatch({
      type: APPEND_HISTORY,
      payload: {
        type: "gloves",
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
