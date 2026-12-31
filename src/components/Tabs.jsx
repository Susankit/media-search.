import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";

const Tabs = () => {
  const tabs = ["photos", "videos"];

  const dispatch = useDispatch();
  const activeTab = useSelector((state)=>
    state = state.search.activeTab
  );

  return (
    <div className="flex  px-5 py-1 bg-(--creamy-white) w-1/5 rounded-full justify-between">
      
        {tabs.map((elem, idx) => {
        return (
          <button
            className={`${activeTab == elem ? "bg-gray-300 text-lg " : "bg-(--creamy-white) text-sm"} text-black rounded-full uppercase px-4 py-2 cursor-pointer`}
            key={idx}
            onClick={()=>{
                dispatch(setActiveTabs(elem))
            }}
          >
            {elem}
          </button>
        );
      })}
      
      
    </div>
  );
};

export default Tabs;
