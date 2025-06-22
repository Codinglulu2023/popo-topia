import { memo, useMemo } from 'react'

/* components */
import { Row, Col } from 'antd'
import CharacterImage from '@components/character-image'

/* hooks */
import useChangedCharacter from '@hooks/use-changed-character'

/* helper */
import { clone, map, pipe, assoc, includes } from 'ramda'
import { withTranslation } from 'next-i18next'

/* mapping */
import Emotions from '@mapping/emotions'

const EmotionPreview = ({ t }) => {
  const [{ changedCharacter }] = useChangedCharacter()

  const emotionItems = useMemo(() => 
    Emotions.map(({ text, type }) => {
      const title = t(text)
      const characterData = pipe(clone, assoc('emotion', type))(changedCharacter)
      
      return (
        <Col xs={12} sm={8} md={6} lg={4} key={type} style={{ marginBottom: '20px', textAlign: 'center' }}>
          <div>
            {includes(type, ['default', 'qBlue']) ? (
              <div style={{ marginBottom: '8px', fontSize: '14px' }}>{title}</div>
            ) : (
              <img
                src={`/emotions/${type}.png`}
                alt={title}
                title={title}
                style={{ width: 32, marginBottom: '8px' }}
              />
            )}
          </div>
          <div style={{ display: 'inline-block', width: '150px', minHeight: '150px' }}>
            <CharacterImage characterData={characterData} resize={1.5}/>
          </div>
        </Col>
      )
    }), [changedCharacter, t])

  return (
    <Row gutter={[16, 16]} justify="center">
      {emotionItems}
    </Row>
  )
}

export default memo(withTranslation('index')(EmotionPreview))
