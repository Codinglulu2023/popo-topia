import React, { useState } from 'react'
import App from 'next/app'
import Head from 'next/head'
import Link from 'next/link'
import { Layout, Select, FloatButton, ConfigProvider } from 'antd'
import { appWithTranslation, withTranslation } from 'next-i18next'
import nextI18NextConfig from '../next-i18next.config.js'
import { Provider } from '../src/store'
import 'antd/dist/reset.css'
import '../styles/globals.css'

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
  const [isChangingLang, setIsChangingLang] = useState(false);
  
  const handleLangChange = async (value) => {
    setIsChangingLang(true);
    await i18n.changeLanguage(value);
    setIsChangingLang(false);
  };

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
            <Select.Option value="zh_tw">繁體中文</Select.Option>
            <Select.Option value="zh_cn">简体中文</Select.Option>
          </Select>
        </div>
      </div>
    </Header>
  );
})

const AppFooter = withTranslation('index')(({ t }) => (
  <Footer className={styles.footer}>
    {t('title')} ©2025 Created by Stella.com
  </Footer>
))

function MyApp({ Component, pageProps }) {
  return (
    <>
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
          <Provider>
            <Component {...pageProps} />
          </Provider>
        </Content>
        <AppFooter />
      </ConfigProvider>
    </>
  )
}

MyApp.getInitialProps = async (appContext) => ({
  ...(await App.getInitialProps(appContext)),
})

export default appWithTranslation(MyApp, nextI18NextConfig)
