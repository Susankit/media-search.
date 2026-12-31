import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast } from "react-toastify";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};

export const collectionSlice = createSlice({
  name: "collection",
  initialState: initialState,
  reducers: {
    addCollection: (state, actions) => {
      const alreadyExists = state.items.find(
        (item) => item.id === actions.payload.id,
      );
      if (!alreadyExists) {
        // console.log(actions.payload);

        state.items.push(actions.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
        // console.log(JSON.parse(localStorage.getItem("collection")));
      }
    },
    removeCollection: (state, actions) => {
      state.items = state.items.filter(
        (item) => item.id !== actions.payload.id,
      );
      localStorage.setItem("collection", JSON.stringify(state.items));
    },
    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem(state.items);
    },
    addedToast: () => {
      toast.success("Added To Collection", {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    },
    removedToast: () => {
      toast.success("Removed From Collection", {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    },
  },
});

export const { addCollection, removeCollection, clearCollection, addedToast,removedToast } =
  collectionSlice.actions;
export default collectionSlice.reducer;
