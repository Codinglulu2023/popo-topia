import React, { useState, useCallback, useEffect, useMemo, memo } from "react";

import { APIGetWz } from "@api";
import { useStore } from "@store";
import { INITIAL_WZ, CHANGE_REGION, UPDATE_REGION_VERSION } from "@store/meta";

/* component */
import {
  faCut,
  faGrinAlt,
  faMale,
  faEyeDropper,
  faHatCowboySide,
  faTshirt,
  faShoePrints,
  faPaw,
  faKhanda,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import { Card, Select, Row, Col } from "antd";
import Tab from "./tab";
import HairTab from "./hair-tab";
import FaceTab from "./face-tab";
import SkinTab from "./skin-tab";
import EarsTab from "./ears-tab";
import MixDyeHairTab from "./mix-dye-hair-tab";
import MixDyeFaceTab from "./mix-dye-face-tab";
import HatTab from "./hat-tab";
import OverallTab from "./overall-tab";
import ShoesTab from "./shoes-tab";
import PetTab from "./pet-tab";
import WeaponTab from "./weapon-tab";
import CapeTab from "./cape-tab";
import History from "./history";
import TabResizer from "./tab-resizer";

/* mapping */
import LanguageToRegion from "@mapping/language-to-region";

/* helper */
import { withTranslation } from "next-i18next";
import { assoc, evolve } from "ramda";

const ApparanceTabMapping = [
  { key: "hair", tab: "tab_hair", icon: faCut, Component: <HairTab /> },
  { key: "face", tab: "tab_face", icon: faGrinAlt, Component: <FaceTab /> },
  { key: "skin", tab: "tab_skin", icon: faMale, Component: <SkinTab /> },
  { key: "ears", tab: "tab_ears", icon: "ears", Component: <EarsTab /> },
  {
    key: "mixdyehair",
    tab: "tab_mix_dye_hair",
    icon: "hair-mixdye",
    Component: <MixDyeHairTab />,
  },
  {
    key: "mixdyeface",
    tab: "tab_mix_dye_face",
    icon: faEyeDropper,
    Component: <MixDyeFaceTab />,
  },
  { key: "hat", tab: "tab_hat", icon: faHatCowboySide, Component: <HatTab /> },
  {
    key: "overall",
    tab: "tab_overall",
    icon: faTshirt,
    Component: <OverallTab />,
  },
  {
    key: "shoes",
    tab: "tab_shoes",
    icon: faShoePrints,
    Component: <ShoesTab />,
  },
  {
    key: "pet",
    tab: "tab_pet",
    icon: faPaw,
    Component: <PetTab />,
  },
  {
    key: "weapon",
    tab: "tab_weapon",
    icon: faKhanda,
    Component: <WeaponTab />,
  },
  {
    key: "cape",
    tab: "tab_cape",
    icon: faWind,
    Component: <CapeTab />,
  },
];

const TabMapping = ApparanceTabMapping.reduce(
  (mapping, tab) => assoc(tab.key, tab, mapping),
  {}
);

function ApparanceTabs({ t, i18n }) {
  const [region] = useStore("meta.region.region", "");
  const [tab, changeTab] = useState(ApparanceTabMapping[0].key);
  const translateTab = useMemo(
    () => ApparanceTabMapping.map(evolve({ tab: t })),
    [i18n.language]
  );
  return useMemo(
    () => (
      <Row style={{ height: "100%" }}>
        <Col span={24} style={{ paddingBottom: 8 }}>
          <Card
            title={t("character_apparance")}
            bordered={false}
            tabList={translateTab}
            onTabChange={changeTab}
            tabProps={{
              renderTabBar: ({ activeKey, onTabClick }) => (
                <Tab
                  tabs={translateTab}
                  activeKey={activeKey}
                  onTabClick={onTabClick}
                />
              ),
            }}
          >
            <TabResizer />
            {TabMapping[tab].Component}
          </Card>
        </Col>
        <Col span={24} style={{ paddingTop: 8 }}>
          <Card
            title={
              <span>
                {t("item_history")}
                <span style={{ fontSize: 12, color: "#999" }}>
                  ({t("history_limit", { count: 20 })})
                </span>
              </span>
            }
            bordered={false}
            style={{ height: "100%", minHeight: 220 }}
            bodyStyle={{ height: "calc(100% - 58px)" }}
          >
            <History />
          </Card>
        </Col>
      </Row>
    ),
    [region, tab, translateTab, t]
  );
}

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(memo(ApparanceTabs));