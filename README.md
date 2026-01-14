🎨 Art Institute Artworks DataTable

A React + TypeScript application built with Vite that displays artwork data from the Art Institute of Chicago API using PrimeReact DataTable with server-side pagination and persistent row selection.

🚀 Live Demo

🔗 Deployed URL: https://fluffy-madeleine-87c376.netlify.app

🔗

📌 Assignment Requirements Covered
Requirement	Status
Vite setup	✅
TypeScript only	✅
PrimeReact DataTable	✅
Server-side pagination	✅
Checkbox row selection	✅
Custom row selection overlay	✅
Netlify / Cloudflare compatible	✅

🛠️ Tech Stack

React 18

TypeScript

Vite

PrimeReact

PrimeFlex

Tailwind CSS

Axios

📂 Project Structure
src/
│
├── api/
│   └── artworks.api.ts        # API calls
│
├── components/
│   ├── ArtTable.tsx           # PrimeReact DataTable
│   └── RowSelectionOverlay.tsx# Custom selection overlay
│
├── types/
│   └── artwork.types.ts       # TypeScript types
│
├── App.tsx
├── main.tsx
└── index.css

🌐 API Used

Art Institute of Chicago API

https://api.artic.edu/api/v1/artworks?page=1


Data is fetched per page using server-side pagination.

📊 Displayed Fields

title

place_of_origin

artist_display

inscriptions

date_start

date_end

🔄 Server-Side Pagination

Pagination is handled using PrimeReact DataTable lazy mode

Data is fetched only for the active page

No prefetching of other pages

Each page change triggers a fresh API request



