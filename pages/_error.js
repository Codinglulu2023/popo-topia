import { withTranslation } from 'next-i18next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

function Error({ statusCode, t }) {
  return (
    <p>
      {statusCode
        ? t('error_with_status', { statusCode })
        : t('error_without_status')}
    </p>
  )
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ['index'])),
  },
})

export default withTranslation('index')(Error) 