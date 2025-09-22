import React, { FC, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Input } from "antd";
import { LIST_SEARCH_PARAM_KEY } from "../constant";
const { Search } = Input;
const ListSearch: FC = () => {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const [searchItem, setSearchItem] = useState("");
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchItem(e.target.value);
  }
  function handleSearch(searchItem: string) {
    nav({
      pathname,
      search: `${LIST_SEARCH_PARAM_KEY}=${searchItem}`,
    });
  }
  return (
    <div>
      <Search
        placeholder="输入关键词"
        allowClear
        enterButton="Search"
        size="large"
        value={searchItem}
        onChange={handleChange}
        onSearch={handleSearch}
      />
    </div>
  );
};
export default ListSearch;
