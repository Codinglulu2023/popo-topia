import React, { useState, useEffect } from 'react'
import App from 'next/app'
import Head from 'next/head'
import Link from 'next/link'
import { Layout, Select, FloatButton, ConfigProvider } from 'antd'
import {
  appWithTranslation,
  withTranslation,
  useTranslation,
} from 'next-i18next'
import nextI18NextConfig from '../next-i18next.config.js'
import { Provider, useDispatch, useStore } from '../src/store'
import { CHANGE_REGION, INITIAL_WZ } from '../src/store/meta'
import LanguageToRegion from '../src/mapping/language-to-region'
import 'antd/dist/reset.css'
import '../styles/globals.css'
import { APIGetWz } from '../src/api'

import styles from '../styles/Home.module.css'

const { Header, Content, Footer } = Layout

const NextHead = withTranslation('index')(({ t, i18n: { language } }) => (
  <Head>
    <title>{t('seo_title')}</title>
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, maximum-scale=1"
    />
    <meta name="description" content={t('seo_desc')} />
    <meta
      name="keywords"
      content="Maplstory Hair,Maplstory Face,Maplstory Mix Dye,Hair cut,楓之谷美髮,楓之谷美容,楓之谷混染"
    />
    <meta property="og:type" content="website" />
    <meta property="og:description" content={t('seo_desc')} />
    <meta
      property="og:url"
      content="https://popotopia.vercel.app/"
    />
    <meta property="og:locale" content={language} />
    <meta property="og:site_name" content={t('title')} />
    <meta property="og:title" content={t('seo_title')} />
  </Head>
))

const AppHeader = withTranslation('index')(({ t, i18n }) => {
  const [isChangingLang, setIsChangingLang] = useState(false)
  const dispatch = useDispatch()
  const [wz] = useStore('meta.wz', {})

  const handleLangChange = async (value) => {
    setIsChangingLang(true)
    await i18n.changeLanguage(value)
    setIsChangingLang(false)
  }

  useEffect(() => {
    const newRegion = LanguageToRegion[i18n.language]
    if (newRegion && wz && Object.keys(wz).length > 0) {
      dispatch({
        type: CHANGE_REGION,
        payload: newRegion,
      })
    }
  }, [i18n.language, dispatch, wz])

  return (
    <Header className={styles.header}>
      <div className={styles['header-container']}>
        <Link href="/">
          <h2 style={{ marginBottom: 0, cursor: 'pointer' }}>
            {t('title')}
            &nbsp;
          </h2>
        </Link>
        <div>
          <Select
            loading={isChangingLang}
            onChange={handleLangChange}
            defaultValue={i18n.language}
          >
            <Select.Option value="en">English</Select.Option>
            <Select.Option value="zh_cn">中文</Select.Option>
          </Select>
        </div>
      </div>
    </Header>
  )
})

const AppFooter = withTranslation('index')(({ t }) => (
  <Footer className={styles.footer}>
    {t('title')} ©2025 Created by Stella.com
  </Footer>
))

const WzInitializer = () => {
  const { i18n } = useTranslation()
  const dispatch = useDispatch()
  const [wz] = useStore('meta.wz', {})

  useEffect(() => {
    if (wz && Object.keys(wz).length > 0) {
      return
    }
    APIGetWz().then((data) => {
      dispatch({ type: INITIAL_WZ, payload: data })
      const savedRegion = localStorage.getItem('region')
      const initialRegion =
        savedRegion && data[savedRegion]
          ? data[savedRegion]
          : data[LanguageToRegion[i18n.language] || 'GMS']
      if (initialRegion) {
        dispatch({ type: CHANGE_REGION, payload: initialRegion })
      }
    })
  }, [i18n, dispatch, wz])

  return null
}

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Provider>
        <WzInitializer />
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#4BD6B1',
            },
          }}
        >
          <NextHead />
          <AppHeader />
          <FloatButton.BackTop />
          <Content className={styles.content}>
            <Component {...pageProps} />
          </Content>
          <AppFooter />
        </ConfigProvider>
      </Provider>
    </>
  )
}

MyApp.getInitialProps = async (appContext) => ({
  ...(await App.getInitialProps(appContext)),
})

export default appWithTranslation(MyApp, nextI18NextConfig)
