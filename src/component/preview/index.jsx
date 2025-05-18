import React, { useState } from 'react'

/* component */
import { Card } from 'antd'
import EmotionTab from './emotion'

/* helper */
import { withTranslation } from 'next-i18next'
import { assoc, evolve } from 'ramda'

const PreviewTabs = [
  { key: 'emotion', tab: 'tab_emotion', Component: <EmotionTab /> },
]

const PreviewTabMapping = PreviewTabs.reduce(
  (mapping, tab) => assoc(tab.key, tab, mapping),
  {}
)

function Preview({ t }) {
  const [previewTab, changePreviewTab] = useState(PreviewTabs[0].key)
  const [isExpanded, setIsExpanded] = useState(false)

  const titleWithArrow = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span>{t('character_preview_all_color')}</span>
      <span 
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded(!isExpanded);
        }} 
        style={{ cursor: 'pointer', userSelect: 'none', fontSize: '12px' }}
      >
        {isExpanded ? '▼' : '▶'}
      </span>
    </div>
  )

  return (
    <div className="preview-section">
      <Card
        title={titleWithArrow}
        bordered={false}
        tabList={PreviewTabs.map(evolve({ tab: t }))}
        onTabChange={changePreviewTab}
      >
        <div style={{ display: isExpanded ? 'block' : 'none' }}>
          {PreviewTabMapping[previewTab].Component}
        </div>
      </Card>
      <style jsx global>{`
        .table-column__active {
          background-color: #ffd4e9 !important;
        }
        .preview-section {
          margin-top: 16px;
        }
      `}</style>
    </div>
  )
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['index'])),
  },
})

export default withTranslation('index')(Preview)
