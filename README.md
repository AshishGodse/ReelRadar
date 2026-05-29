# ReelRadar

A simple static web app for browsing sample trending Instagram-style hashtags by Indian state and city.

## What is included

- `index.html`: main web page
- `styles.css`: styling for a clean, modern interface
- `script.js`: city/state dropdown logic and demo trending data

## How it works

1. Select an Indian state.
2. Choose a major city from that state.
3. Click "Show trending tags" to view a list of sample trending hashtags.

> This prototype is a static demo. Real Instagram trending data would require Instagram API access, developer authentication, and a backend service.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. In repository settings, enable GitHub Pages from the `main` branch.
3. Set the publishing source to the root folder.
4. Visit the provided GitHub Pages URL.

## Requirements for a real Instagram trends app

- Instagram Graph API or another approved Instagram data source
- Facebook developer account and app registration
- API authentication tokens and permissions
- Backend server to proxy requests (required for secure tokens and CORS handling)
- A data model that maps cities/states to Instagram locations or trending searches
- Error handling for rate limits, invalid auth, and changes in Instagram API policies
