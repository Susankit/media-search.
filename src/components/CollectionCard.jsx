import React from "react";
import {
  removedToast,
  removeCollection,
} from "../redux/features/collectionSlice";
import { useDispatch } from "react-redux";
import { useRef } from "react";
import { Link } from "react-router-dom";

const ComponentCard = ({ item }) => {
  const videoRef = useRef(null);
  const dispatch = useDispatch();

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item));
    dispatch(removedToast());
  };

  return (
    <div className="w-[20vw] h-80 relative rounded-xl overflow-hidden">
      {/* <a className="h-full" target="_blank" href={item.url}>
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.thumbnail}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : (
          ""
        )}
      </a> */}
      <Link to="/preview" state={{ item: item }}>
        {/* <PreviewPage /> */}
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center"
            // src={item.src}
            src={item.thumbnail}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            ref={videoRef}
            // onMouseEnter={() => {
            //   handleMouseEnter();
            // }}
            // onMouseLeave={() => {
            //   handleMouseLeave();
            // }}
            className="h-full w-full object-cover object-center hover:scale-110 transition-transform "
            loop
            muted
            poster={item.thumbnail}
            src={item.src}
          ></video>
        ) : (
          ""
        )}
      </Link>
      <div
        id="bottom"
        className="flex justify-between gap-3 items-center w-full px-4 py-6 absolute bottom-0 text-white"
      >
        <h2 className="text-lg font-semibold capitalize h-14 overflow-hidden">
          {item.title}
        </h2>

        <button
          onClick={() => {
            removeFromCollection(item);
          }}
          className="bg-red-500 text-white text-lg rounded cursor-pointer active:scale-95 font-semibold px-3 py-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default ComponentCard;
