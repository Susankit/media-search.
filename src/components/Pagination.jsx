import React from "react";

const Pagination = ({ currentPage, nextPage, prevPage }) => {

    // console.log(currentPage);
    

  return (
    <div className="flex items-center  gap-15">
      <button 
      onClick={()=>{
        prevPage();
      }}
      className="bg-(--color2) text-2xl font-bold p-3 rounded-full cursor-pointer active:scale-95">
        <i className="ri-arrow-left-s-line"></i>
      </button>
      <h2 className="text-xl">Page {currentPage}</h2>
      <button 
      onClick={()=>{
        nextPage();
      }}
      className="bg-(--color2) text-2xl font-bold p-3 rounded-full cursor-pointer active:scale-95">
        <i className="ri-arrow-right-s-line"></i>
      </button>
    </div>
  );
};

export default Pagination;
