# Customer Support FAQ Bot

A RAG-based chatbot that answers customer questions using real support conversations, and escalates to a human agent when no strong match is found.

**Status:** Planned (project scaffold)

## How it works
1. `prepare_data.py` cleans the tweets and pairs each customer question with the company reply.
2. `build_index.py` embeds the pairs and stores them in ChromaDB.
3. `rag.py` retrieves the closest pairs for a new question. A weak match escalates; otherwise the LLM answers using only the retrieved replies.
4. `app.py` is the Streamlit chat UI.

## Tech stack
Python, pandas, ChromaDB, Streamlit, Claude / OpenAI API

## Data
Kaggle: [Customer Support on Twitter](https://www.kaggle.com/datasets/thoughtvector/customer-support-on-twitter). Download `twcs.csv` into `data/`. The data is not committed.

## Run it
```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env            # add your API key
python app/prepare_data.py
python app/build_index.py
streamlit run app/app.py
```

## Project page (Tailwind CSS)
`index.html` is the project page, styled with Tailwind and hosted on GitHub Pages.
```bash
npm install
npm run build:css      # rebuilds assets/styles.css
```

## Skills demonstrated
- Data cleaning and preprocessing with pandas
- Retrieval-augmented generation (RAG) pipeline design
- Vector embeddings and similarity search
- Prompt engineering for grounded, low-hallucination responses

---
Mahanandi Reddy (Venkatesh Akurathi), MSc Computer Science / Data Science, University of Hertfordshire
