import React, { useState } from 'react'

/* component */
import { Card } from 'antd'
import HairTab from './hair-mix-color'
import FaceTab from './face-mix-color'

/* helper */
import { withTranslation } from 'next-i18next'
import { assoc, evolve } from 'ramda'

const PreviewTabs = [
  { key: 'hair', tab: 'tab_hair', Component: <HairTab /> },
  { key: 'face', tab: 'tab_face', Component: <FaceTab /> },
]

const PreviewTabMapping = PreviewTabs.reduce(
  (mapping, tab) => assoc(tab.key, tab, mapping),
  {}
)

function Preview({ t }) {
  const [previewTab, changePreviewTab] = useState(PreviewTabs[0].key)

  return (
    <Card
      title={t('character_preview_mix_color')}
      bordered={false}
      tabList={PreviewTabs.map(evolve({ tab: t }))}
      onTabChange={changePreviewTab}
      style={{ display: 'none' }}
    >
      {PreviewTabMapping[previewTab].Component}
    </Card>
  )
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['index'])),
  },
})

export default withTranslation('index')(Preview)
