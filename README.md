# Open Notebook (Pinokio Launcher)

This launcher runs the Open Notebook Docker image locally with one-click install, start, and shutdown.

## What it does
- Pulls and runs the official Docker image.
- Creates local data folders: `notebook_data` and `surreal_data`.
- Generates `docker-compose.yml` and `.env` from your settings.

## How to use
1. Click **Install** and enter your API settings.
2. Click **Start** to run the container.
3. Click **Open Web UI** to open `http://localhost:8502`.
4. Click **Shutdown** to run `docker compose down`.

You can re-run **Configure** anytime to update `API_URL` or other environment variables.

## API access
The backend API is exposed on port `5055` and configured by `API_URL` in `.env`.
Use the upstream Open Notebook documentation to find the exact endpoints. The examples below show
the base URL pattern to call any endpoint you need.

JavaScript (fetch):
```javascript
const baseUrl = process.env.API_URL || "http://localhost:5055";
const res = await fetch(`${baseUrl}/your-endpoint`, {
  method: "GET"
});
const data = await res.json();
console.log(data);
```

Python (requests):
```python
import os
import requests

base_url = os.environ.get("API_URL", "http://localhost:5055")
resp = requests.get(f"{base_url}/your-endpoint")
resp.raise_for_status()
print(resp.json())
```

Curl:
```bash
API_URL="${API_URL:-http://localhost:5055}"
curl -sS "$API_URL/your-endpoint"
```

## Notes
- Docker is required. If it is not installed, the launcher shows a clear error message.
- Data persists in `notebook_data` and `surreal_data`.
