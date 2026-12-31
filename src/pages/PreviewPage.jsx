import React from "react";
import { Link, useLocation } from "react-router-dom";

const PreviewPage = () => {
  const location = useLocation();
  const item = location.state?.item;

  if (!item) return <div>Media not found</div>;
  // console.log(item.src);

  return (
    <div className="flex gap-2 p-10 h-160">
      <Link
        to="/"
        className="bg-(--color1) p-3 h-13 w-15 rounded-full text-2xl"
      >
        <i className="ri-arrow-left-s-line"></i>
      </Link>
      <div className="flex gap-5 h-full">
        <div className=" w-7/10 rounded-2xl">
          {item.type == "photo" ? (
            <img
              className="object-contain h-full w-full"
              src={item.src}
              alt=""
            />
          ) : (
            <video
              className="object-contain h-full w-full"
              src={item.src}
              controls
              autoPlay
              muted
              loop
              playsInline
            ></video>
          )}
        </div>
        <div className="border-2 w-3/10 flex flex-col bg-(--color1) gap-2  text-lg rounded-2xl p-5">
          <h1>
            <span className="text-xl font-semibold">ID</span> : {item.id}
          </h1>
          <h1 className="capitalize">
            <span className="text-xl font-semibold">Title</span> : {item.title}
          </h1>
          <h1 className="capitalize">
            <span className="text-xl font-semibold">Description</span> :
             {item.description}
          </h1>
          <h1>
            <span className="text-xl font-semibold">Height</span> :{" "}
            {item.height}
          </h1>
          <h1>
            <span className="text-xl font-semibold">Width</span> : {item.width}
          </h1>
          <h1>
            <span className="text-xl font-semibold">Platform</span> :{" "}
            {item.type === "photo" ? "Unsplash" : "Pixabay"}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;
