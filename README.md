# Vaididea Frontend Monolith Refactoring

This project contains the refactored, production-ready frontend for Vaididea Healthcare.

## What was done?
The original 1728-line monolithic `vaididea2.html` file was systematically audited and broken down into a professional directory structure without altering a single visual pixel or animation behavior.

## Directory Structure
- `components/`: Pure HTML partials (Hero, Navbar, Portals)
- `css/`: Extracted CSS (global, animations, components)
- `js/`: Modular JavaScript logic (observers, navigation, api contract)
- `docs/`: Architecture and Backend Integration Guides

## How to run locally
Because the HTML files are now modular, opening `index.html` directly in Chrome may result in a CORS `file://` protocol error preventing the dynamic component loader from injecting the HTML.

**Solution:**
Simply run the included script:
```powershell
./start_dev_server.ps1
```
This will start a local server at `http://localhost:8000` and open your browser automatically.

## Next Steps for Backend
Please refer to `docs/BACKEND_INTEGRATION_GUIDE.md` for instructions on templating and API integration.
