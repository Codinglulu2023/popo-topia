import { useCallback, useMemo } from "react";
import { Modal, message, Tooltip } from "antd";
import {
  ExclamationCircleOutlined,
  DeleteOutlined,
  CopyOutlined,
  DownloadOutlined,
  LinkOutlined,
} from "@ant-design/icons";
import { useDispatch } from "@store";
import { CHARACTER_DUPLICATE, CHARACTER_DELETE } from "@store/character";
import copyTextToClipboard from "@utils/copy-to-clipboard";
import getShareUrl from "@utils/get-share-url";
import { withTranslation } from "next-i18next";
import styles from "@styles/character-card.module.css";

const CharacterActions = ({ characterData, t }) => {
  const dispatch = useDispatch();

  // Check if characterData is valid
  if (!characterData || !characterData.id) {
    console.error("CharacterActions received invalid character data:", characterData);
    return null;
  }

  const { handleShare, handleExport, handleDuplicate, handleDelete } = useMemo(() => ({
    handleShare: (e) => {
      e.stopPropagation();
      const url = getShareUrl(characterData);
      copyTextToClipboard(url);
      message.success(t("success_copy_url"));
    },

    handleExport: (e) => {
      e.stopPropagation();
      const target = document.createElement("a");
      const blob = new Blob([JSON.stringify(characterData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      target.href = url;
      target.download = `${characterData.name || "empty"}-data.json`;
      target.click();
      target.remove();
    },

    handleDuplicate: (e) => {
      e.stopPropagation();
      if (characterData && characterData.id) {
        dispatch({ type: CHARACTER_DUPLICATE, payload: characterData.id });
      } else {
        console.error("Cannot duplicate character: missing ID", characterData);
      }
    },

    handleDelete: (e) => {
      e.stopPropagation();
      if (characterData && characterData.id) {
        Modal.confirm({
          title: t("control_delete_title"),
          icon: <ExclamationCircleOutlined />,
          content: t("control_delete_content"),
          okText: t("control_delete_yes"),
          okButtonProps: { danger: true },
          cancelText: t("control_delete_no"),
          onOk: () => dispatch({ type: CHARACTER_DELETE, payload: characterData.id }),
        });
      } else {
        console.error("Cannot delete character: missing ID", characterData);
      }
    }
  }), [characterData, dispatch, t]);

  return (
    <div className={styles["character-actions"]} onClick={(e) => e.stopPropagation()}>
      <Tooltip title={t("control_share")}>
        <div className={styles["action-button"]} onClick={handleShare}>
          <LinkOutlined className={styles["action-button-icon"]} />
        </div>
      </Tooltip>
      <Tooltip title={t("control_export")}>
        <div className={styles["action-button"]} onClick={handleExport}>
          <DownloadOutlined className={styles["action-button-icon"]} />
        </div>
      </Tooltip>
      <Tooltip title={t("control_duplicate")}>
        <div className={styles["action-button"]} onClick={handleDuplicate}>
          <CopyOutlined className={styles["action-button-icon"]} />
        </div>
      </Tooltip>
      <Tooltip title={t("control_delete")}>
        <div className={`${styles["action-button"]} ${styles.danger}`} onClick={handleDelete}>
          <DeleteOutlined className={styles["action-button-icon"]} />
        </div>
      </Tooltip>
    </div>
  );
};

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["index"])),
  },
});

export default withTranslation("index")(CharacterActions);