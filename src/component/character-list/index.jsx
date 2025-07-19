import {
  useMemo,
  memo,
  useEffect,
  useCallback,
  useState,
  Fragment,
} from "react";

/* store */
import { useStore } from "@store";
import {
  CHARACTER_INITIAL,
  CHARACTER_APPEND,
  CHARACTER_REORDER,
  CHARACTER_CHANGE,
} from "@store/character";

/* components */
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { Input, Col } from "antd";
import CharacterItem from "./character-item";

/* i18n */
import { withTranslation } from "next-i18next";

/* utils */
import { clone } from "ramda";
import { UPDATE_CHARACTER } from "@store/meta";
import getCharacterUpdateData from "@utils/get-character-update-data";
import fakeCharacter from "./fake-character";

const CharacterList = ({ t }) => {
  const [characters, dispatch] = useStore("character.characters", []);
  const [search, updateSearch] = useState("");
  // Store a reference to current character
  const [currentCharacter] = useStore("character.current", {});

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Load characters from storage - do this once
    const storageKey = "POPOTOPIA_characters";
    let storageCharacters = [];
    try {
      const storedData = localStorage.getItem(storageKey);
      storageCharacters = storedData ? JSON.parse(storedData) : [];
    } catch (err) {
      // Silently handle parse errors and proceed with empty array
      storageCharacters = [];
    }

    // Create a default character if none exists
    if (storageCharacters.length === 0) {
      const defaultCharacter = clone(fakeCharacter);
      defaultCharacter.id = Date.now(); // Ensure unique ID
      defaultCharacter.name = "Default Character";
      storageCharacters = [defaultCharacter];
      localStorage.setItem(storageKey, JSON.stringify(storageCharacters));
    }

    // Initialize characters if needed
    if (!characters.length) {
      dispatch({
        type: CHARACTER_INITIAL,
        payload: storageCharacters,
      });

      // Select first character if available and no current character is selected
      const timeoutId = setTimeout(() => {
        if (!currentCharacter || !currentCharacter.id) {
          const firstChar = storageCharacters[0];
          if (firstChar) {
            // First select the character
            dispatch({
              type: CHARACTER_CHANGE,
              payload: firstChar.id,
            });

            // Then update meta with character data
            const characterData = getCharacterUpdateData(firstChar);
            dispatch({
              type: UPDATE_CHARACTER,
              payload: characterData,
            });
          }
        }
      }, 100);

      // Clean up the timeout if component unmounts
      return () => clearTimeout(timeoutId);
    }
  }, [characters.length, currentCharacter, dispatch]);
  const handleDragEnd = useCallback((result) => {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;
    dispatch({ type: CHARACTER_REORDER, payload: result });
  }, []);

  return useMemo(
    () => (
      <Fragment>
        <Col span={24} sm={18} xl={12} xxl={8}>
          <Input.Search
            placeholder={t("search_character")}
            onChange={({ target: { value } }) => updateSearch(value)}
            allowClear
          />
        </Col>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable
            droppableId="characters"
            direction="horizontal"
            isCombineEnabled={false}
          >
            {(dropProvided, dropSnapshot) => (
              <div
                ref={(ref) => dropProvided.innerRef(ref)}
                className="drop"
                {...dropProvided.droppableProps}
              >
                {characters
                  // Ensure character has necessary properties before filtering
                  .filter(
                    (character) => character && typeof character === "object"
                  )
                  // Safe filter with name - use empty string if name doesn't exist
                  .filter((character) => {
                    const name = character.name || "";
                    return search ? name.includes(search) : true;
                  })
                  .map((character, index) => (
                    <CharacterItem
                      data={character}
                      index={index}
                      // Ensure character has an id, or use index as fallback
                      key={character.id || `character-${index}`}
                      isDragDisabled={!!search}
                    />
                  ))}
                {dropProvided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
        <style jsx>{`
          .drop {
            overflow-x: auto;
            display: flex;
            height: 200px;
          }
        `}</style>
      </Fragment>
    ),
    [characters, search]
  );
};

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default memo(withTranslation("index")(CharacterList));