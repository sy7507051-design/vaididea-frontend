# Backend Integration Guide

## Overview
This guide provides instructions for the backend engineering team to integrate the Vaididea frontend into the actual server infrastructure (Node.js/Express, Python/Django, PHP/Laravel, etc.).

## Component Integration
The frontend has been strictly modularized into the `frontend/components/` directory.

### Templating Example (EJS / Blade / Jinja)
You can directly include these components in your master layouts.

**Example (Laravel Blade):**
```html
<body>
    @include('components.navbar')
    @include('components.hero')
    @include('components.provider-ecosystem')
    @include('components.footer')
</body>
```

## API Mocking Contract (`js/api.js`)
We have abstracted dynamic data logic into `frontend/js/api.js`.
Currently, the UI is hydrated using placeholders inside the HTML mockups.

### Required Endpoints to Build
To bring the Provider Ecosystem to life, build the following endpoints to replace the dummy data in `api.js`:

1. `GET /api/v1/hospital/metrics`
   - Returns: `{ totalDoctors: Int, departments: Int, todaysAppointments: Int, bedCapacity: Int }`
2. `GET /api/v1/hospital/reviews`
   - Returns: `Array<{ user: String, rating: Int, comment: String }>`
3. `POST /api/v1/auth/login`
   - Payload: `{ email: String, password: String }`

## Form Handling
All buttons currently use `#` as their `href` or lack forms. Update the following components with actual forms or JS actions:
- `navbar.html`: "Join Network" and "Login" buttons.
- `provider-ecosystem.html`: "Register Hospital", "Register Clinic", etc.

## CSS Compilation
The frontend currently uses Tailwind via CDN for development.
Before deploying to production:
1. Install Tailwind CLI (`npm install -D tailwindcss`)
2. Compile the CSS: `npx tailwindcss -i ./css/global.css -o ./dist/output.css --minify`
3. Remove the CDN `<script>` tag from `index.html`.
