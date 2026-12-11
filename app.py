"""Bijli Samajh local development server.

Run with: python app.py
Optional AI: set OPENAI_API_KEY and (optionally) OPENAI_MODEL.
Without a key, explanations use the deterministic offline engine.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import urllib.request
import urllib.error

ROOT = Path(__file__).resolve().parent
FRONTEND = ROOT / "frontend"
HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8000"))

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND), **kwargs)

    def _json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path != "/api/explain":
            return self._json(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 100_000:
                return self._json(400, {"error": "Invalid request size"})
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            bill = body.get("bill", {})
            language = body.get("language", "ur")
            from backend.bill_calculator import validate_and_calculate
            from backend.offline_explainer import explain_bill
            result = validate_and_calculate(bill)
            fallback = explain_bill(result, language)
            api_key = os.environ.get("OPENAI_API_KEY")
            if not api_key:
                return self._json(200, {"mode": "offline-rules", "explanation": fallback})
            prompt = (
                "Explain this electricity bill in simple, respectful language for a "
                "non-technical household. Return concise plain text in the requested "
                "language. Preserve every number exactly. Do not invent taxes, tariffs, "
                "penalties, causes, or advice. If a field is unknown, say it is not provided. "
                f"Language code: {language}. Calculated bill data: {json.dumps(result, ensure_ascii=False)}"
            )
            model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
            req_data = json.dumps({
                "model": model,
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.2
            }).encode("utf-8")
            req = urllib.request.Request(
                "https://api.openai.com/v1/chat/completions",
                data=req_data,
                headers={"Authorization": f"Bearer {api_key}",
                         "Content-Type": "application/json"},
                method="POST"
            )
            try:
                with urllib.request.urlopen(req, timeout=18) as response:
                    ai_data = json.loads(response.read().decode("utf-8"))
                content = ai_data["choices"][0]["message"]["content"].strip()
                if not content:
                    raise ValueError("Empty AI response")
                return self._json(200, {"mode": "ai", "explanation": content,
                                        "fallback": fallback})
            except (urllib.error.URLError, KeyError, ValueError, TimeoutError):
                return self._json(200, {"mode": "offline-fallback",
                                        "explanation": fallback,
                                        "notice": "AI service unavailable; offline explanation shown."})
        except (ValueError, TypeError, json.JSONDecodeError) as exc:
            return self._json(400, {"error": str(exc)})

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

if __name__ == "__main__":
    print(f"Bijli Samajh running at http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop.")
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
