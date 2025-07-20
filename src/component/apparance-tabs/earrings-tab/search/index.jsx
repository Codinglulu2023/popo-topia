import { useCallback } from "react";
import { Input, Col } from "antd";
import { useStore } from "@store";
import { SEARCH_UPDATE } from "@store/search";
import { withTranslation } from "next-i18next";

const Search = ({ t }) => {
  const [{ name }, dispatch] = useStore("search.earrings", { name: "" });
  const handleChange = useCallback(
    ({ target: { value } }) => {
      dispatch({
        type: SEARCH_UPDATE,
        payload: {
          type: "earrings",
          field: "name",
          value,
        },
      });
    },
    [dispatch]
  );
  return (
    <Col span={24} className="pb-4">
      <Input
        size="large"
        placeholder={t("type_earrings_name")}
        value={name}
        onChange={handleChange}
        allowClear
      />
    </Col>
  );
};

export default withTranslation("index")(Search);
