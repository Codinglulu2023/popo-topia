import React, { memo, useState, useCallback } from 'react'
import { Row, Col, Card, Dropdown, Menu, Modal, message } from 'antd'
import { PlusOutlined, ImportOutlined, SnippetsOutlined } from '@ant-design/icons'

/* component */
import ApparanceTabs from '@components/apparance-tabs'
import Preview from '@components/preview'
import MixPreview from '@components/preview/mix-preview'
import CharacterDifferent from '@components/character-different'
import CharacterList from '@components/character-list'
import DefaultCharacter from '@components/character-list/character-new/default-character'

/* store */
import { useDispatch } from '@store'
import { CHARACTER_APPEND } from '@store/character'

/* utils */
import importCharactersFromFile from '@utils/import-characters-from-file'

/* helper */
import { withTranslation } from '@i18n'

function Home({ t }) {
  const dispatch = useDispatch()
  const [modalVisible, setModalVisible] = useState(false)
  const [selectCharacter, setSelectCharacter] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleImportFile = useCallback((e) => {
    const files = e.target.files
    if (files.length) {
      setIsLoading(true)
      importCharactersFromFile(files).then((data) => {
        dispatch({ type: CHARACTER_APPEND, payload: data })
        setIsLoading(false)
      })
    }
  }, [])

  const handleModalOk = useCallback(() => {
    setModalVisible(false)
    dispatch({ type: CHARACTER_APPEND, payload: [selectCharacter] })
    setSelectCharacter(null)
  }, [selectCharacter])

  const handleModalCancel = useCallback(() => {
    setModalVisible(false)
    setSelectCharacter(null)
  }, [])

  const menu = (
    <Menu>
      <Menu.Item key="import">
        <label style={{ cursor: 'pointer', width: '100%' }}>
          <input
            type="file"
            accept=".json"
            multiple
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
          <ImportOutlined /> {t('import_from')} {t('import_import')}
        </label>
      </Menu.Item>
      <Menu.Item key="template" onClick={() => setModalVisible(true)}>
        <SnippetsOutlined /> {t('import_template')}
      </Menu.Item>
    </Menu>
  )

  return (
    <Row gutter={[16, 16]}>
      <Col span={24} lg={12} xl={8}>
        <ApparanceTabs />
      </Col>
      <Col span={24} lg={12} xl={16}>
        <Card
          title={t('character_comparison')}
          bordered={false}
        >
          <CharacterDifferent />
        </Card>
        <Card 
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {t('character_list')}
              <Dropdown overlay={menu} trigger={['click']}>
                <PlusOutlined style={{ cursor: 'pointer', fontSize: '16px' }} />
              </Dropdown>
            </div>
          }
          bordered={false}
        >
          <CharacterList />
        </Card>
      </Col>
      <Col span={24}>
        <Preview />
      </Col>
      <Col span={24}>
        <MixPreview />
      </Col>
      <Modal
        title={t('import_template_title')}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText={t('import_template_ok')}
        cancelText={t('import_template_cancel')}
        width={600}
        centered
      >
        <DefaultCharacter
          id={(selectCharacter && selectCharacter.id) || ''}
          handleSelect={setSelectCharacter}
        />
      </Modal>
    </Row>
  )
}

Home.getInitialProps = async () => ({
  namespacesRequired: ['index'],
})

export default withTranslation('index')(Home)
