import React, { memo, useState, useCallback, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { Row, Col, Card, Dropdown, Menu, Modal } from "antd";
import {
  PlusOutlined,
  ImportOutlined,
  SnippetsOutlined,
} from "@ant-design/icons";

/* component */
const ApparanceTabs = dynamic(() => import("@components/apparance-tabs"), {
  ssr: false,
});
const Preview = dynamic(() => import("@components/preview"), {
  ssr: false,
});
const MixPreview = dynamic(() => import("@components/preview/mix-preview"), {
  ssr: false,
});
const CharacterDifferent = dynamic(
  () => import("@components/character-different"),
  {
    ssr: false,
  }
);
const CharacterList = dynamic(() => import("@components/character-list"), {
  ssr: false,
});
const DefaultCharacter = dynamic(
  () => import("@components/character-list/character-new/default-character"),
  {
    ssr: false,
  }
);

/* store */
import { useDispatch, useStore } from "@store";
import { CHARACTER_APPEND } from "@store/character";

/* utils */
import importCharactersFromFile from "@utils/import-characters-from-file";

/* helper */
import { withTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function Home({ t }) {
  const dispatch = useDispatch();
  const [currentCharacter] = useStore("character.current", {});
  const [selectCharacter, setSelectCharacter] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleImportFile = useCallback((e) => {
    const files = e.target.files;
    if (files.length) {
      setIsLoading(true);
      importCharactersFromFile(files).then((data) => {
        dispatch({ type: CHARACTER_APPEND, payload: data });
        setIsLoading(false);
      });
    }
  }, []);

  const handleModalOk = useCallback(() => {
    setModalVisible(false);
    dispatch({ type: CHARACTER_APPEND, payload: [selectCharacter] });
    setSelectCharacter(null);
  }, [selectCharacter]);

  const handleModalCancel = useCallback(() => {
    setModalVisible(false);
    setSelectCharacter(null);
  }, []);

  const menu = useMemo(
    () => (
      <Menu>
        <Menu.Item key="import">
          <label style={{ cursor: "pointer", width: "100%" }}>
            <input
              type="file"
              accept=".json"
              multiple
              onChange={handleImportFile}
              style={{ display: "none" }}
            />
            <ImportOutlined /> {t("import_from")} {t("import_import")}
          </label>
        </Menu.Item>
        <Menu.Item key="template" onClick={() => setModalVisible(true)}>
          <SnippetsOutlined /> {t("import_template")}
        </Menu.Item>
      </Menu>
    ),
    [t, handleImportFile]
  );

  if (!isClient) {
    return <div>Loading...</div>;
  }

  // Check if a character is selected (has an id property)
  const isCharacterSelected = currentCharacter && currentCharacter.id;

  return (
    <Row gutter={[16, 16]}>
      <Col span={24} lg={12} xl={12}>
        <Card
          title={
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {t("character_list")}
              <Dropdown overlay={menu} trigger={["click"]}>
                <PlusOutlined style={{ cursor: "pointer", fontSize: "16px" }} />
              </Dropdown>
            </div>
          }
          bordered={false}
        >
          <CharacterList />
        </Card>
        {isCharacterSelected && (
          <Card title={t("character_comparison")} bordered={false}>
            <CharacterDifferent />
          </Card>
        )}
      </Col>
      <Col span={24} lg={12} xl={12}>
        <ApparanceTabs />
      </Col>
      <Col span={24}>
        <Preview />
      </Col>
      <Col span={24}>
        <MixPreview />
      </Col>
      <Modal
        title={t("import_template_title")}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText={t("import_template_ok")}
        cancelText={t("import_template_cancel")}
        width={600}
        centered
      >
        <DefaultCharacter
          id={(selectCharacter && selectCharacter.id) || ""}
          handleSelect={setSelectCharacter}
        />
      </Modal>
    </Row>
  );
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(memo(Home));