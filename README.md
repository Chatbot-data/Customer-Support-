# Customer Support FAQ Bot

A retrieval-augmented generation (RAG) chatbot that searches historical customer-support conversations, returns a grounded response when it finds a close match, and escalates to a human agent when it cannot find a sufficiently relevant example.

## What is included

- `app/prepare_data.py` — cleans the Kaggle dataset and creates customer-question/company-reply pairs.
- `app/build_index.py` — creates a persistent ChromaDB vector index.
- `app/rag.py` — retrieves similar conversations and optionally uses Claude to compose a grounded answer.
- `app/app.py` — Streamlit chat interface.
- `index.html`, `src/input.css`, `tailwind.config.js` — project information webpage and Tailwind CSS source.

## 1. Requirements

Install Python 3.10 or newer and Node.js 18 or newer. Download the Kaggle **Customer Support on Twitter** dataset from:

https://www.kaggle.com/datasets/thoughtvector/customer-support-on-twitter

Place the original `twcs.csv` file inside the `data/` folder. The dataset is not included in this repository.

## 2. Create and activate a Python environment

Windows PowerShell:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
```

macOS/Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install Python packages:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## 3. Configure the AI provider (optional)

The project works in retrieval-only mode without an API key. To enable Claude-generated answers, copy `.env.example` to `.env`, then add an Anthropic API key and a model name available to your account:

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Edit `.env` and set `ANTHROPIC_API_KEY`. Never upload `.env` or expose the key in screenshots, source code, or GitHub. If no key is configured, the app returns the closest historical support reply rather than generating an answer.

## 4. Prepare the dataset

From the project root:

```bash
python app/prepare_data.py
```

This reads `data/twcs.csv` and writes `data/faq_pairs.csv`. It uses the dataset's `inbound` and `response_tweet_id` fields to pair customer messages with company replies and removes duplicate pairs. Some rows will be skipped if no linked reply is present.

## 5. Build the searchable knowledge base

```bash
python app/build_index.py
```

This creates the local `chroma_db/` vector database. The first run may download an embedding model and can take some time. Re-run this command whenever you replace or update the prepared FAQ data.

## 6. Start the chatbot

```bash
streamlit run app/app.py
```

Streamlit prints a local address (usually `http://localhost:8501`). Open it in your browser and ask a question. The app shows the retrieved examples so you can inspect why it produced a response. If the best match is not close enough, it asks the customer to contact a human agent.

## 7. Build the Tailwind project webpage

Install the Node dependencies and compile the CSS:

```bash
npm install
npm run build:css
```

This creates `assets/styles.css`, which is referenced by `index.html`. Open `index.html` in a browser to view the project information page. Re-run `npm run build:css` after changing the HTML or Tailwind configuration.

## 8. GitHub and deployment

1. Create a GitHub repository named `customer-support-faq-bot`.
2. Upload the source files and folders. Do **not** upload `.env`, `.venv/`, `chroma_db/`, or the raw/processed CSV dataset.
3. Replace the placeholder GitHub URL in `index.html` with your repository URL.
4. Build CSS locally and upload the generated `assets/styles.css` file.
5. In GitHub, open **Settings → Pages** and deploy from the `main` branch and `/ (root)` folder.
6. GitHub Pages will show the published website address in the Pages settings.

GitHub Pages hosts the static project webpage only. It does not run the Python chatbot. To make the interactive chatbot available online, deploy the Streamlit app separately on a Python-compatible hosting service and configure its secrets there. Do not put API keys in the webpage or GitHub repository.

## Project flow

```text
Kaggle twcs.csv
      ↓
prepare_data.py
      ↓
data/faq_pairs.csv
      ↓
build_index.py
      ↓
ChromaDB vector knowledge base
      ↓
Customer question → retrieve similar support conversations
      ↓
Strong match? ── Yes → Claude grounded answer (or retrieved reply)
      │
      No
      ↓
Escalate to a human support agent
```

## Important limitations

- This is a prototype built from historical public support conversations, not a live connection to any company's order, payment, or account systems.
- Historical replies may be outdated or specific to the original customer's case. The bot should not promise refunds, delivery dates, or account changes.
- The similarity threshold is configurable with `MAX_DISTANCE` in `.env`. Review retrieved examples and tune it against a small evaluation set before real customer use.
- Review dataset licensing, privacy, and usage conditions before publishing or using the data commercially.

## Skills demonstrated

Python, pandas, data cleaning, text preprocessing, vector embeddings, ChromaDB, semantic search, retrieval-augmented generation, prompt engineering, Streamlit, Tailwind CSS, Git and GitHub.
