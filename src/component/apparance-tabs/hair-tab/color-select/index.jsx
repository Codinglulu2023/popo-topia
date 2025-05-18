import { memo, useMemo, useCallback, useEffect } from 'react'
import { useStore } from '@store'

/* action */
import { UPDATE_CHARACTER } from '@store/meta'
import { APPEND_HISTORY } from '@store/history'

/* helper */
import { formatHairId } from '@utils/group-hair'
import { keys, includes, isEmpty } from 'ramda'

const colors = [
  { id: '0', color: 'rgb(68, 68, 68)' },
  { id: '1', color: 'rgb(255, 89, 89)' },
  { id: '2', color: 'rgb(255, 185, 99)' },
  { id: '3', color: 'rgb(245, 226, 57)' },
  { id: '4', color: 'rgb(160, 216, 147)' },
  { id: '5', color: 'rgb(147, 183, 216)' },
  { id: '6', color: 'rgb(179, 147, 216)' },
  { id: '7', color: 'rgb(135, 107, 78)' },
]

const ColorSelect = () => {
  const [{ id: hairId, colorId }, dispatch] = useStore('meta.character.hair')
  const [{ region, version }] = useStore('meta.region')
  const [hairs] = useStore('hair')
  const currentHair = useMemo(
    () =>
      !isEmpty(hairs) && hairId ? hairs[formatHairId(hairId)] : { colors: {} },
    [hairs, hairId]
  )

  const hasThisColor = useCallback(
    (id) =>
      hairId && currentHair ? includes(id, keys(currentHair.colors)) : true,
    [hairs, hairId]
  )

  const handleChange = useCallback(
    ({ target: { value: hairColorId } }) => {
      const hasColor = currentHair.colors[hairColorId]
      const updateData = {
        id: hasColor ? hasColor.id : hairId,
        colorId: hairColorId,
        region,
        version,
      }
      dispatch({
        type: UPDATE_CHARACTER,
        payload: {
          hair: updateData,
          mixHairColorId: hairColorId,
        },
      })
      dispatch({
        type: APPEND_HISTORY,
        payload: {
          type: 'hair',
          name: currentHair.name,
          ...updateData,
        },
      })
    },
    [currentHair, hairId, region, version]
  )

  // Set default color to black (id: '0') when no color is selected
  useEffect(() => {
    if (!colorId && Object.keys(hairs).length > 0) {
      handleChange({ target: { value: '0' } })
    }
  }, [hairs, colorId])

  return (
    <ul className="select">
      {colors.map(({ id, color }) => (
        <li className="select-item" key={`hair-select-${id}`}>
          <input
            type="radio"
            name="select"
            id={`color-select-${id}`}
            className="select-item-checkbox"
            value={id}
            checked={+id === +(colorId || '0')}
            onChange={handleChange}
          />
          <label
            htmlFor={`color-select-${id}`}
            className={`select-item-block ${
              hasThisColor(id) ? '' : 'select-item-block__none'
            }`}
            style={{ backgroundColor: color }}
          />
        </li>
      ))}
      <style jsx>{`
        .select {
          display: flex;
          margin: 0;
          margin-top: 4px;
          padding: 4px;
          list-style: none;
          background: linear-gradient(135deg, rgba(75, 214, 177, 0.08), rgba(255, 198, 88, 0.08));
          border-radius: 10px;
          gap: 3px;
          box-shadow: 
            0 2px 6px rgba(75, 214, 177, 0.06),
            inset 0 1px 2px rgba(255, 255, 255, 0.2);
        }
        .select-item {
          flex: 1;
          max-width: 22px;
          transform: translateY(0);
          animation: bounce 2s ease-in-out infinite;
        }
        .select-item:nth-child(odd) {
          animation-delay: 0.5s;
        }
        .select-item:nth-child(3n) {
          animation-delay: 1s;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1px) scale(1.05); }
        }
        .select-item-checkbox {
          display: none;
        }
        .select-item-checkbox:checked + .select-item-block {
          transform: scale(0.9);
          border: 1.5px solid #4BD6B1;
          box-shadow: 
            0 0 6px rgba(75, 214, 177, 0.25),
            inset 0 1px 2px rgba(255, 255, 255, 0.3);
        }
        .select-item-block {
          display: block;
          width: 100%;
          padding-bottom: 100%;
          position: relative;
          border-radius: 6px;
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          border: 1.5px solid transparent;
          box-shadow: 
            0 1px 3px rgba(0, 0, 0, 0.04),
            inset 0 1px 2px rgba(255, 255, 255, 0.15);
        }
        .select-item-block:hover {
          transform: scale(1.1) translateY(-1px) rotate(-2deg);
          box-shadow: 
            0 3px 8px rgba(75, 214, 177, 0.15),
            inset 0 1px 2px rgba(255, 255, 255, 0.25);
        }
        .select-item-block__none {
          filter: contrast(0.7) opacity(0.4);
          cursor: not-allowed;
          transform: none !important;
          animation: none !important;
        }
      `}</style>
    </ul>
  )
}

export default memo(ColorSelect)
