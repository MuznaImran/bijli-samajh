# Bijli Samajh ⚡

**Har zubaan mein, har ghar ke liye.**  
An offline-first, multilingual electricity-bill explainer prototype for underserved communities in Pakistan.

## The problem

Many households receive electricity bills containing technical terms and numerical details that are difficult to understand. People who primarily speak a regional language, older adults, and people with limited digital literacy can face additional barriers.

## The solution

Bijli Samajh lets a user choose a language, enter basic bill details, and receive a plain-language explanation. Core calculations and a local explanation remain available offline after the app has been loaded once.

## Current prototype features

- Language selection: Pashto, Punjabi (initial Gurmukhi-script draft), Sindhi, Urdu, and Roman Urdu.
- Manual entry of current units, previous units, total amount, and optional due date.
- Local usage comparison and bill summary.
- Sample bill for a quick demonstration.
- PWA service-worker caching for offline reopening after the first successful load.
- Optional OpenAI-compatible explanation endpoint when `OPENAI_API_KEY` is configured.
- Deterministic local explanation fallback when internet or AI service is unavailable.
- Basic input validation and accessible, responsive interface.

## Important language note

The included regional-language strings are **initial drafts**, not certified translations. They require review by native speakers, including dialect and script validation. Punjabi is currently represented in Gurmukhi as a prototype; a Shahmukhi version should be validated and added for Pakistani Punjabi-speaking users. Speech output depends on the voices installed by the user's browser/device and is not guaranteed for every language.

## Run locally

Requirements: Python 3.9 or newer. No third-party Python packages are required.

```bash
git clone https://github.com/YOUR-USERNAME/bijli-samajh.git
cd bijli-samajh
python app.py
```

Open **http://127.0.0.1:8000** in your browser.

For offline PWA testing, open the app once while online, then use the browser's offline mode and reload. Service workers generally require localhost or HTTPS.

## Optional AI explanations

The app works without an AI key. To enable online AI explanations, set an API key in your local environment. Never put a key in frontend JavaScript or commit it to GitHub.

PowerShell:

```powershell
$env:OPENAI_API_KEY="your-api-key"
python app.py
```

macOS/Linux:

```bash
export OPENAI_API_KEY="your-api-key"
python app.py
```

Optional model override:

```bash
export OPENAI_MODEL="gpt-4o-mini"
```

The server sends only the entered bill numbers and selected language to the configured AI API. Do not enter account numbers, names, addresses, meter identifiers, or other personal information into this prototype.

## Project structure

```text
bijli-samajh/
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── LICENSE
├── .gitignore
├── backend/
│   ├── __init__.py
│   ├── bill_calculator.py
│   └── offline_explainer.py
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── manifest.json
│   └── service-worker.js
├── samples/
│   └── sample_bill.json
├── tests/
├── translations/
└── docs/
```

## What the calculations mean

- Unit change = current-month units − previous-month units.
- Percentage change = unit change ÷ previous-month units × 100, when the previous value is greater than zero.
- Total amount is displayed as entered; this prototype does not calculate official tariffs, taxes, fuel adjustments, or late fees.

## Privacy and safety

- The app does not ask for a customer's name, address, account number, or meter number.
- The prototype does not store bill values in a database.
- When AI is enabled, entered numeric bill details and language are sent to the configured AI provider for explanation.
- Never commit API keys or real customer bills.
- This tool explains user-entered information; it does not verify the accuracy of an official bill, detect theft, or provide official tariff calculations.

## Testing

Run:

```bash
python -m unittest discover -s tests -v
```

See [docs/TESTING.md](docs/TESTING.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Venturethon impact evaluation

Primary metric: **time taken to correctly identify the total amount, due date, and current units**.

Test plan:
1. Ask a participant to find those three details on a sample bill without the app.
2. Record completion time and correctness.
3. Repeat with Bijli Samajh in the participant's preferred language.
4. Compare results across participants and report sample size, median time, and accuracy.
5. Do not present a target as a measured result.

Suggested initial target: reduce the time needed to identify the three details by 50%. This is a target only; actual results must come from user testing.

## Known weaknesses

- Regional-language translations need native-speaker validation.
- Punjabi Shahmukhi is not yet implemented.
- Voice availability depends on device/browser-installed speech voices.
- No image OCR or automatic bill parsing is included in this MVP.
- AI explanation requires internet and an API key.
- Offline support requires the app to have been loaded once and cached.
- The app does not validate actual utility-provider tariffs or bills.

## License

MIT.
