/* component */
import { Switch } from 'antd'

/* helper */
import { withTranslation } from 'next-i18next'

const FrontBackSwitch = ({ t, checked, onChange }) => (
  <Switch
    checkedChildren={t('switch_front')}
    unCheckedChildren={t('switch_back')}
    checked={checked}
    onChange={onChange}
  />
)

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['index'])),
  },
})

export default withTranslation('index')(FrontBackSwitch)
