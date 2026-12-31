import React, { useEffect, useState } from "react";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from "react-redux";
import Pagination from "../components/Pagination";

const ResultPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const { query } = useSelector((store) => store.search);

  const nextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  //   const { query } = useSelector((store) => store.search);

  return (
    <div>
      <div className="flex items-center justify-center mb-10">
        <Tabs />
      </div>
      <ResultGrid currentPage={currentPage} />
      <div className="flex items-center justify-center">
        <Pagination
          currentPage={currentPage}
          nextPage={nextPage}
          prevPage={prevPage}
        />
      </div>
    </div>
  );
};

export default ResultPage;
