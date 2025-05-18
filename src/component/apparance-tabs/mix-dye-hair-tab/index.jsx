import { useCallback, useMemo } from 'react'

/* actions */
import { useStore } from '@store'
import { UPDATE_CHARACTER } from '@store/meta'

/* components */
import { Row, Col, Card } from 'antd'
import OpacitySlider from './opacity-slider'

/* utils */
import { formatHairId } from '@utils/group-hair'
import { F, includes, keys, isEmpty } from 'ramda'

/* i18n */
import { withTranslation } from 'next-i18next'

/* mapping */
import HairColors from '@mapping/hair-color'

const MixDyeHair = ({ tabType, t }) => {
  const [
    {
      hair: { id: hairId, colorId: hairColorId },
      mixHairColorId,
      mixHairOpacity,
    },
    dispatch,
  ] = useStore('meta.character')
  const [{ region, version }] = useStore('meta.region')
  const [hairs] = useStore('hair')
  const currentHair = useMemo(
    () =>
      !isEmpty(hairs) && hairId ? hairs[formatHairId(hairId)] : { colors: {} },
    [hairs, hairId]
  )
  const hasThisColor = useCallback(
    (id) =>
      hairId && currentHair ? includes(id, keys(currentHair.colors)) : false,
    [currentHair, hairId]
  )

  const handleChangeColor = useCallback(
    (field) => ({ target: { value: colorId } }) => {
      const hasColor = currentHair.colors[colorId]
      const payload =
        field === 'hair'
          ? {
              hair: {
                id: hasColor ? hasColor.id : hairId,
                colorId,
                region,
                version,
              },
            }
          : {
              [field]: colorId,
            }
      dispatch({
        type: UPDATE_CHARACTER,
        payload,
      })
    },
    [currentHair, hairId, region, version]
  )
  const getImageSrc = useCallback(
    (id) =>
      (currentHair.colors[id] &&
        `https://maplestory.io/api/${region}/${version}/item/${currentHair.colors[id].id}/icon`) ||
      '',
    [currentHair.id, region, version]
  )

  return (
    <Row gutter={[8, 8]}>
      <Col xs={{ span: 12, order: 1 }} sm={{ span: 6, order: 1 }}>
        <Card
          title={t('base_color')}
          size="small"
          headStyle={{ textAlign: 'center' }}
        >
          <Row gutter={[6, 6]}>
            {HairColors.map(({ id, color, name }) => (
              <Col span={12} key={`base-${id}`}>
                <input
                  type="radio"
                  name="hair-base-select"
                  id={`hair-base-select-${id}`}
                  className="select-item-checkbox"
                  value={id}
                  checked={+id === +hairColorId}
                  onChange={hasThisColor(id) ? handleChangeColor('hair') : F}
                />
                <label
                  htmlFor={`hair-base-select-${id}`}
                  className={`select-item-block ${
                    hasThisColor(id) ? '' : 'select-item-block__none'
                  }`}
                  title={name}
                  style={{ backgroundColor: color }}
                />
              </Col>
            ))}
          </Row>
        </Card>
      </Col>
      <Col xs={{ span: 24, order: 3 }} sm={{ span: 12, order: 2 }}>
        <h3 className="mix-text">{t('mix_hair_preview')}</h3>
        <div className="mix-preview">
          <img
            className="mix-preview-image"
            src={getImageSrc(hairColorId)}
            alt={currentHair.name}
          />
          <img
            className="mix-preview-image"
            src={getImageSrc(mixHairColorId) || getImageSrc(hairColorId) || ''}
            alt={currentHair.name}
            style={{ opacity: mixHairOpacity || 0 }}
          />
        </div>
        <OpacitySlider />
      </Col>
      <Col xs={{ span: 12, order: 2 }} sm={{ span: 6, order: 3 }}>
        <Card
          title={t('mix_color')}
          size="small"
          headStyle={{ textAlign: 'center' }}
        >
          <Row gutter={[6, 6]}>
            {HairColors.map(({ id, color, name }) => (
              <Col span={12} key={`mix-${id}`}>
                <input
                  type="radio"
                  name="hair-mix-select"
                  id={`hair-mix-select-${id}`}
                  className="select-item-checkbox"
                  value={id}
                  checked={+id === +mixHairColorId}
                  onChange={
                    hasThisColor(id) ? handleChangeColor('mixHairColorId') : F
                  }
                />
                <label
                  htmlFor={`hair-mix-select-${id}`}
                  className={`select-item-block ${
                    hasThisColor(id) ? '' : 'select-item-block__none'
                  }`}
                  title={name}
                  style={{ backgroundColor: color }}
                />
              </Col>
            ))}
          </Row>
        </Card>
      </Col>
      <style jsx>{`
        .mix-text {
          text-align: center;
          color: #4BD6B1;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 12px;
          text-shadow: 0 1px 2px rgba(75, 214, 177, 0.2);
          letter-spacing: 0.5px;
        }
        .mix-preview {
          position: relative;
          margin-left: auto;
          margin-right: auto;
          width: 60px;
          height: 80px;
          margin-top: 25px;
          filter: drop-shadow(0 4px 8px rgba(75, 214, 177, 0.15));
          animation: bounce 4s ease-in-out infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .mix-preview-image {
          position: absolute;
          width: 100%;
        }
        .select-item-block {
          display: block;
          width: 100%;
          padding-bottom: 100%;
          position: relative;
          border-radius: 12px;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          border: 2px solid transparent;
          box-shadow: 
            0 2px 8px rgba(0, 0, 0, 0.05),
            inset 0 2px 4px rgba(255, 255, 255, 0.2);
        }
        .select-item-checkbox {
          display: none;
        }
        .select-item-checkbox:checked + .select-item-block {
          transform: scale(0.92);
          border: 2px solid #4BD6B1;
          box-shadow: 
            0 0 12px rgba(75, 214, 177, 0.3),
            inset 0 2px 4px rgba(255, 255, 255, 0.4);
        }
        .select-item-block:hover {
          transform: scale(1.15) translateY(-2px) rotate(-5deg);
          box-shadow: 
            0 6px 16px rgba(75, 214, 177, 0.2),
            inset 0 2px 4px rgba(255, 255, 255, 0.4);
        }
        .select-item-block__none {
          filter: contrast(0.7) opacity(0.5);
          cursor: not-allowed;
          transform: none !important;
          animation: none !important;
        }
      `}</style>
    </Row>
  )
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['index'])),
  },
})

export default withTranslation('index')(MixDyeHair)
