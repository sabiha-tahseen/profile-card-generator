# ✳ Persona — Profile Card Generator

A polished, responsive profile-card studio built with **Python, Flask, HTML, CSS and JavaScript**. Enter a name, a short bio and an HTTPS image URL. Flask validates the data and returns JSON; the browser builds the card from that server response.

## Features

- Responsive dark editorial-style interface with a live-looking card preview.
- Frontend sends a JSON `POST` request to `POST /profile`.
- Server-side validation for required fields, name length, bio length and HTTPS image URLs.
- Invalid submissions return HTTP `400` with a clear JSON error message.
- User-provided text is rendered with JavaScript `textContent` (not `innerHTML`).
- Image-loading fallback displays the user's initial if the remote image cannot load.

## Project structure

```text
profile-card-generator/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
└── screenshots/
    └── README.md
```

## Requirements

- Python 3.9 or newer
- pip
- A web browser

## Setup and run

### 1. Open the project folder

```bash
cd profile-card-generator
```

### 2. Create and activate a virtual environment (recommended)

**Windows PowerShell**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, you can use Command Prompt:
```bat
venv\Scripts\activate.bat
```

**macOS / Linux**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start Flask

```bash
python app.py
```

Open **http://127.0.0.1:5000** in your browser.

## API details

**Endpoint:** `POST /profile`  
**Content-Type:** `application/json`

Example request:

```json
{
  "name": "Avery",
  "bio": "Designing, learning and building useful things.",
  "image_url": "https://example.com/avatar.jpg"
}
```

Successful response (`200`):

```json
{
  "message": "Your profile is ready!",
  "profile": {
    "name": "Avery",
    "bio": "Designing, learning and building useful things.",
    "image_url": "https://example.com/avatar.jpg"
  }
}
```

Invalid requests return status `400` and an `error` message.

## Validation rules

- Name, bio and image URL are required.
- Name must be 60 characters or fewer.
- Bio must be 300 characters or fewer.
- Image URL must be a valid HTTPS URL with a hostname.

## Test the required behaviours

1. **Valid input:** enter a name, a bio under 300 characters and a direct HTTPS image URL. The card should update.
2. **Missing field:** leave one field empty. The page should show an error; the API response should be HTTP 400.
3. **Long bio:** enter more than 300 characters. The server should reject it with HTTP 400.
4. **HTTP image URL:** use `http://example.com/photo.jpg`. The server should reject it with HTTP 400.
5. **Safe text rendering:** enter `<b>hello</b>` as the bio. The card must display the literal text `<b>hello</b>`, not bold HTML.

### Optional API test with curl

```bash
curl -i -X POST http://127.0.0.1:5000/profile \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Avery\",\"bio\":\"Hello there\",\"image_url\":\"http://example.com/photo.jpg\"}"
```

The response should have HTTP status `400`.

## Screenshots for submission

Capture these from your running app and save them in the `screenshots/` folder:

- `valid-submission.png` — a successfully generated profile card.
- `invalid-submission.png` — an invalid form submission with the error message visible.
- `safe-text.png` (recommended) — a bio containing `<b>hello</b>` displayed literally.

Then add them to this README if you want them visible on the repository page:

```markdown
![Valid submission](screenshots/valid-submission.png)
![Invalid submission](screenshots/invalid-submission.png)
![Safe text rendering](screenshots/safe-text.png)
```

## Security note

The app uses `textContent` for user-supplied name and bio values, preventing those values from being interpreted as HTML. The image URL is checked on the server for HTTPS and a hostname. This is a learning project; in a production app, add stricter image-host policies, rate limiting, CSRF protections where applicable, and disable Flask debug mode.

## GitHub submission

1. Create a **public** repository named `profile-card-generator`.
2. Upload the project files (do not upload your `venv/` folder).
3. Make sure the README and screenshots are included.
4. Open the repository in a private/incognito browser window to confirm it is public.
