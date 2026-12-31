import React from "react";
import { useDispatch, useSelector } from "react-redux";
import ComponentCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const dispatch = useDispatch();
  const collection = useSelector((state) => state.collection.items);

  const clear = () => {
    dispatch(clearCollection());
  };

  return (
    <div className="p-5 overflow-auto">
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold">Your Collection</h2>
        {/* <button
          onClick={() => {
            clear()
          }}
          className="bg-red-500 px-3 py-1 rounded text-lg active:scale-95 cursor-pointer"
        >
          Clear Collection
        </button> */}
        {collection.length > 0 && (
          <button
            onClick={() => dispatch(clearCollection())}
            className="bg-red-500 px-3 py-1 rounded text-lg active:scale-95 cursor-pointer"
          >
            Clear Collection
          </button>
        )}
      </div>
      {/* <div className="flex items-center justify-center h-100 text-3xl">
        {collection == "" ? <h1>Nothing Here...</h1> : ""}
      </div> */}

      {/* <div className="flex flex-wrap gap-15 w-full justify-start p-5">
        {collection.map((item, idx) => {
          return (
            <div key={idx}>
              <ComponentCard item={item} />
            </div>
          );
        })}
      </div> */}
      {(collection.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-3 text-center">
          <div className="text-7xl opacity-50">📂</div>
          <h1 className="text-3xl font-semibold">Nothing Here...</h1>
          <p className="text-gray-400">
            Your collection is empty. Start adding some media!
          </p>
        </div>
      ) : <div className="flex flex-wrap gap-15 w-full justify-start p-5">
        {collection.map((item, idx) => {
          return (
            <div key={idx}>
              <ComponentCard item={item} />
            </div>
          );
        })}
      </div> )}
    </div>
  );
};

export default CollectionPage;
