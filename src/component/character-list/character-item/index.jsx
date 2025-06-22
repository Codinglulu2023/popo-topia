import { Fragment } from 'react'
import { Draggable } from 'react-beautiful-dnd'
import CharacterImage from '@components/character-image'
import CharacterActions from './character-actions'
import styles from '@styles/character-card.module.css'
import { useDispatch } from '@store'
import { CHARACTER_CHANGE } from '@store/character'
import { UPDATE_CHARACTER } from '@store/meta'
import getCharacterUpdateData from '@utils/get-character-update-data'

const CharacterItem = ({ data, index, isDragDisabled }) => {
  const dispatch = useDispatch()

  const handleSelect = () => {
    dispatch({ type: CHARACTER_CHANGE, payload: data.id })
    dispatch({
      type: UPDATE_CHARACTER,
      payload: getCharacterUpdateData(data),
    })
  }

  return (
    <Fragment>
      <Draggable
        draggableId={data.id.toString()}
        index={index}
        isDragDisabled={isDragDisabled}
      >
        {(provided, dragSnapshot) => (
          <div
            ref={(ref) => provided.innerRef(ref)}
            className={`${styles['character-card']} ${
              dragSnapshot.isDragging ? styles['drag-item__isdrag'] : ''
            }`}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={handleSelect}
          >
            <CharacterImage characterData={data} square resize={0.8} />
            <div className={styles['character-name']}>{data.name || data.id}</div>
            <CharacterActions characterData={data} />
          </div>
        )}
      </Draggable>
    </Fragment>
  )
}

export default CharacterItem
