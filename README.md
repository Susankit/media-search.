# Media Search

A modern media discovery platform built with **React** that allows users to search, explore, and preview high-quality photos and videos using the Unsplash and Pixabay APIs. Users can also create and manage their personal media collections through an interactive interface.

## Features

- **Media Search:** Search for photos and videos using keywords.
- **Multiple API Integration:** Fetch media content from Unsplash and Pixabay.
- **Home Page:** Explore and discover photos and videos.
- **Collection Management:** Add media to your personal collection and remove it whenever needed.
- **Pagination:** Navigate through multiple pages of search results.
- **Media Preview:** View individual media with additional details on a dedicated preview page.
- **Toast Notifications:** Get instant feedback when adding or removing items from your collection.
- **State Management:** Manage application-wide collection state using Redux Toolkit.
- **Desktop-Only Design:** Designed specifically for laptop and desktop screens. The application is not responsive and is not optimized for mobile devices.

## Tech Stack

1. React.js => Frontend development 
2. Redux Toolkit => Global state management 
3. React Router DOM => Client-side routing 
4. Tailwind CSS => Styling 
5. Unsplash API => Photo search and discovery 
6. Pixabay API => Photo and video search 
7. React Toastify => Toast notifications 
8. Axios => API requests 
9. JavaScript => Application logic 

## Pages

### 1. Home Page
- Search and explore photos and videos.
- Browse media from Unsplash and Pixabay.
- Navigate through search results using pagination.
- <img width="1917" height="920" alt="image" src="https://github.com/user-attachments/assets/4e318858-0510-489c-9930-c376bea74293" />


### 2. Collection Page
- View all saved media in one place.
- Remove items from your collection.
- Receive toast notifications for collection actions.
- <img width="1917" height="926" alt="image" src="https://github.com/user-attachments/assets/6aa7e083-ee86-40a5-89e4-5cabbfa120c5" />


### 3. Preview Page
- View selected media individually.
- Explore additional media details.
- Access a dedicated preview of photos and videos.
- <img width="1917" height="915" alt="image" src="https://github.com/user-attachments/assets/ca19f3c1-91a6-4ac9-b720-79079b6eff22" />

## Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/Susankit/Media-Search
```

**2. Navigate to the project directory**

```bash
cd Media-Search
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
VITE_PIXABAY_API_KEY=your_pixabay_api_key
```

**5. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Integration

- **Unsplash API:** Fetches photos based on search queries.
- **Pixabay API:** Fetches photos and videos based on search queries.

## Author

Developed as a frontend development project to explore React, Redux Toolkit, API integration, and modern web application development.
