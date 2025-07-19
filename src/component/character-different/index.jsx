import { useMemo, useState, useCallback, Fragment } from "react";

/* store */
import { useStore } from "@store";
import { UPDATE_CHARACTER } from "@store/meta";
import { CHARACTER_UPDATE, CHARACTER_CHANGE } from "@store/character";

/* components */
import { Row, Col, Button, Input, Tooltip, Switch, Select } from "antd";
import { ReloadOutlined, SaveOutlined, UserOutlined } from "@ant-design/icons";
import CharacterImage from "@components/character-image";
import Scale from "./scale";

/* hooks */
import useChangedCharacter from "@hooks/use-changed-character";

/* i18n */
import { withTranslation } from "next-i18next";

/* utils */
import getCharacterUpdateData from "@utils/get-character-update-data";

/* mapping */
import Actions from "@mapping/actions";
import { mergeRight } from "ramda";

const isClient = typeof window !== "undefined";

const CharacterDifferent = ({ t }) => {
  const [{ currentCharacter, changedCharacter }, dispatch] =
    useChangedCharacter();
  const [property, updateProperty] = useState({
    action: "stand1",
    animating: false,
    scale: "origin",
  });
  const handleChangeProperty = (filed) => (value) => {
    console.log(`Property ${filed} changed to:`, value);
    updateProperty((state) => ({ ...state, [filed]: value }));
  };
  const handleEditName = ({ target: { value } }) => {
    dispatch({
      type: UPDATE_CHARACTER,
      payload: {
        name: value,
      },
    });
  };
  const handleReset = useCallback(() => {
    dispatch({
      type: UPDATE_CHARACTER,
      payload: getCharacterUpdateData(currentCharacter),
    });
  }, [currentCharacter]);
  const handleSave = useCallback(() => {
    // Only proceed if changedCharacter exists and has an id
    if (changedCharacter && changedCharacter.id) {
      dispatch({ type: CHARACTER_UPDATE, payload: changedCharacter });
      dispatch({ type: CHARACTER_CHANGE, payload: changedCharacter.id });
    } else {
      console.error(
        "Cannot save character: No valid character or character ID"
      );
    }
  }, [changedCharacter]);
  const resize = (() => {
    const result = (() => {
      if (property.scale === "full") {
        return isClient && window.innerWidth > 500 ? 0.6 : 0.9;
      }
      if (property.scale === "origin") {
        return 1;
      }
      if (property.scale.startsWith("origin-")) {
        return parseFloat(property.scale.replace("origin-", ""));
      }
      return 1;
    })();
    console.log(
      "Calculated resize value:",
      result,
      "from scale:",
      property.scale
    );
    return result;
  })();
  // Ensure we don't try to merge with null/undefined objects
  const _currentCharacter = currentCharacter
    ? mergeRight(currentCharacter, property)
    : property;
  const _changedCharacter = changedCharacter
    ? mergeRight(changedCharacter, property)
    : property;
  return (
    <Fragment>
      <Row gutter={[8, 8]}>
        <Col xs={24} md={12} xl={12}>
          <Tooltip
            title={t("edit_character_name")}
            key={(currentCharacter && currentCharacter.name) || "name"}
          >
            <Input
              placeholder={t("type_character_name")}
              onChange={handleEditName}
              defaultValue={(currentCharacter && currentCharacter.name) || ""}
              key={(currentCharacter && currentCharacter.name) || "name-input"}
              prefix={<UserOutlined />}
            />
          </Tooltip>
        </Col>
        <Col xs={12} md={6} xl={8}>
          <Select
            style={{ width: "100%" }}
            onChange={handleChangeProperty("action")}
            defaultValue={property.action}
          >
            {Actions.map(({ type, text }) => (
              <Select.Option value={type}>{t(text)}</Select.Option>
            ))}
          </Select>
        </Col>
        <Col xs={12} md={6} xl={8}>
          {t("character_animation")}：
          <Switch onChange={handleChangeProperty("animating")} />
        </Col>
      </Row>
      <Row gutter={[0, 8]} style={{ maxWidth: 620, margin: "0 auto" }}>
        <Col span={24}>
          <Row>
            <Col flex="1 0 0">
              <div
                style={{
                  minHeight: "300px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <CharacterImage
                  characterData={_currentCharacter}
                  resize={resize}
                  square={true}
                />
              </div>
            </Col>
            <Col className="character-display">
              <div className="changearrow">&gt;</div>
            </Col>
            <Col flex="1 0 0">
              {changedCharacter && changedCharacter.isChange ? (
                <div
                  style={{
                    minHeight: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <CharacterImage
                    characterData={_changedCharacter}
                    resize={resize}
                    square={true}
                  />
                </div>
              ) : (
                <div className="not-change">{t("not_thing_change")}</div>
              )}
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Scale
            value={property.scale}
            onChange={handleChangeProperty("scale")}
          />
        </Col>
        <Col span={24}>
          <Row>
            <Col flex="1 0 0">
              <Button
                type="default"
                size="large"
                icon={<ReloadOutlined />}
                disabled={!changedCharacter || !changedCharacter.isChange}
                onClick={handleReset}
                block
              >
                {t("reset_character")}
              </Button>
            </Col>
            <Col className="character-display"></Col>
            <Col flex="1 0 0">
              <Button
                type="primary"
                size="large"
                icon={<SaveOutlined />}
                disabled={!changedCharacter || !changedCharacter.isChange}
                onClick={handleSave}
                block
              >
                {t("save_character")}
              </Button>
            </Col>
          </Row>
        </Col>
        <style jsx global>{`
          .character-display {
            flex-basis: 80px;
          }
          @media screen and (max-width: 576px) {
            .character-display {
              flex-basis: 5px;
            }
          }
        `}</style>
        <style jsx>{`
          .changearrow {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100%;
          }
          .not-change {
            height: 100%;
            color: #999;
            display: flex;
            justify-content: center;
            align-items: center;
            word-break: break-all;
          }
        `}</style>
      </Row>
    </Fragment>
  );
};

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(CharacterDifferent);
