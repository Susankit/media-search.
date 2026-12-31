import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-between items-center  p-5">
      <div className=" bg-(--creamy-white) text-black px-5 py-2 rounded-full  text-2xl font-semibold tracking-widest">
        Media Search <i className="ri-search-2-line"></i>
      </div>
      <div className="flex justify-between gap-10 bg-(--creamy-white) rounded-full w-1/5 text-black text-xl px-5 py-2">
        <Link to="/" className="hover:scale-110 transition-transform duration-300">
          <i className="ri-home-3-fill"></i> Home
        </Link>
        <Link to="/collection" className="hover:scale-110 transition-transform duration-300">
        <i className="ri-bookmark-fill"></i>  Collection
        </Link>
        {/* <Link to="" className="hover:scale-110 transition-transform duration-300">
        <i class="ri-heart-fill"></i>  Favs
        </Link> */}
        {/* <Link to="" className="hover:scale-110 transition-transform duration-300">
        <i className="ri-fire-fill"></i>  Trending
        </Link> */}
      </div>
    </div>
  );
};

export default Header;
