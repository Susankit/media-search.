import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

export async function fetchPhotos(query, page, per_page=10) {
    const res = await axios.get("https://api.unsplash.com/search/photos",{
        params:{query, page, per_page},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`},
    })
    // console.log(res);
    
    return res.data;
}

export async function fetchVideos(q,page, per_page=10) {
    const res = await axios.get("https://pixabay.com/api/videos/", {
        params:{
            q, 
            page,
            per_page,
            key: PIXABAY_KEY,
        },
        
    })
    
    return res.data;
}