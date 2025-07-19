import { Fragment } from "react";
import { Draggable } from "react-beautiful-dnd";
import CharacterImage from "@components/character-image";
import CharacterActions from "./character-actions";
import styles from "@styles/character-card.module.css";
import { useDispatch } from "@store";
import { CHARACTER_CHANGE } from "@store/character";
import { UPDATE_CHARACTER } from "@store/meta";
import getCharacterUpdateData from "@utils/get-character-update-data";

const CharacterItem = ({ data, index, isDragDisabled }) => {
  const dispatch = useDispatch();

  // Debug log to help diagnose the issue
  console.log("CharacterItem received data:", {
    id: data?.id,
    name: data?.name,
    selectedItems: data?.selectedItems ? Object.keys(data.selectedItems) : null,
  });

  const handleSelect = () => {
    // Ensure data has valid ID before dispatching
    if (!data || !data.id) {
      console.error("Cannot select character: missing ID", data);
      return;
    }

    try {
      // Wrap the dispatch calls in a try-catch to catch and log any errors
      console.log("Selecting character with ID:", data.id);
      dispatch({ type: CHARACTER_CHANGE, payload: data.id });

      const characterData = getCharacterUpdateData(data);
      console.log("Character update data:", characterData);

      dispatch({
        type: UPDATE_CHARACTER,
        payload: characterData,
      });
    } catch (error) {
      console.error("Error selecting character:", error);
    }
  };

  return (
    <Fragment>
      <Draggable
        draggableId={(data.id || `character-${index}`).toString()}
        index={index}
        isDragDisabled={isDragDisabled}
      >
        {(provided, dragSnapshot) => (
          <div
            ref={(ref) => provided.innerRef(ref)}
            className={`${styles["character-card"]} ${
              dragSnapshot.isDragging ? styles["drag-item__isdrag"] : ""
            }`}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={handleSelect}
          >
            <CharacterImage characterData={data} square resize={0.8} />
            <div className={styles["character-name"]}>
              {data.name || data.id}
            </div>
            <CharacterActions characterData={data} />
          </div>
        )}
      </Draggable>
    </Fragment>
  );
};

export default CharacterItem;