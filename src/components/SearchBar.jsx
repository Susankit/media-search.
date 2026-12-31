import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";
import Tabs from "./Tabs";
import ResultGrid from "./ResultGrid";

const SearchBar = () => {
  const [text, setText] = useState("");
  const { query } = useSelector((store) => store.search);

  const searchHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    // setText("");
  };

  const dispatch = useDispatch();

  return (
    <div className="w-full">
      <div className="w-full flex flex-col gap-5">
        <h2 className="text-5xl font-bold">Explore Beyond <span className="text-7xl text-(--color4) typing-text mb-3">Imagination</span></h2>
        <h2 className="text-5xl font-bold">Search, discover and collect stunning visual content.</h2>
        <div className="flex items-center justify-center mt-10 ">
          <form
          className="flex p-5 gap-3 w-2/3 text-center items-center justify-center"
          onSubmit={(e) => {
            searchHandler(e);
            // console.log(text);
          }}
        >
          <input
            required
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
            type="text"
            placeholder="Search Anything..."
            className="border-2 rounded-full text-xl w-full px-5 py-2 outline-none"
          />
          <button className=" rounded-full h-13 w-15 text-3xl font-bold text-black  bg-(--color5) active:scale-95 hover:bg-[#303D59] cursor-pointer">
            <i className="ri-search-line"></i>
          </button>
        </form>
        </div>
      </div>

      {/* {query != "" ? (
        <div >
          <Tabs />
        </div>
      ) : (
        ""
      )} */}
    </div>
  );
};

export default SearchBar;
