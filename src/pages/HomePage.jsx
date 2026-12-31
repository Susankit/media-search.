import React from "react";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ResultPage from "./ResultPage";

const HomePage = () => {
  const { query } = useSelector((store) => store.search);

  return (
    <div className="flex items-center justify-center flex-col text-center h-full mt-30 ">
      <SearchBar />
      {query != "" ? 
      <div className="mt-10 p-10">
        <ResultPage />
      </div>
      : ""}
    </div>
  );
};

export default HomePage;
