import React, { useEffect } from "react";
import {
  setResults,
  setLoading,
  setError,
  clearResults,
} from "../redux/features/searchSlice";
import { fetchPhotos, fetchVideos } from "../api/mediaApi";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";

const ResultGrid = ({currentPage}) => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(
    function () {
        if(!query) return;
      const getData = async () => {
        try {
          dispatch(setLoading());
          let data = [];
          if (activeTab == "photos") {
            let res = await fetchPhotos(query,currentPage);
            // console.log(res.results);
            
            data = res.results.map((item) => ({
              id: item.id,
              type: "photo",
              thumbnail: item.urls.thumb,
              src: item.urls.full,
              title: item.alt_description || "photo",
              url:item.links.html,
              description:item.description || "Photo",
              height:item.height,
              width:item.width,
            }));
          }
          if (activeTab == "videos") {
            let res = await fetchVideos(query,currentPage);
            // console.log(res.hits);
            
            data = res.hits.map((item) => ({
              id: item.id,
              type: "video",
              thumbnail: item.videos.large.thumbnail,
              src: item.videos.large.url,
              title: item.heading || "video",
              url:item.pageURL,
              description:item.description || "Video",
              height:item.videos.large.height,
              width:item.videos.large.width,
            }));
          }
          // console.log(data);
          
          dispatch(setResults(data));
        } catch (err) {
          dispatch(setError(err.message));
        }
      };
      getData();
    },
    [query, activeTab, dispatch, currentPage],
  );

  // if (error) return <h1>Error</h1>;
  // if (loading) return <h1>Loading...</h1>;
  return (
    <div className="flex flex-wrap gap-3 p-5 w-full justify-between overflow-auto">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;


