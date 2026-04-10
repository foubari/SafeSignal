# SafeSignal

SafeSignal is a public-safety RAG copilot designed to monitor public alerts and news-like sources, retrieve the most relevant information, rerank it, and generate grounded, source-backed summaries for end users.

## Goal

The goal of this project is to build a practical LLM application that demonstrates core RAG skills on a useful real-world use case, including:

- document ingestion
- document cleaning
- chunking
- embeddings and vector retrieval
- reranking
- grounded answer generation
- structured extraction
- lightweight evaluation

SafeSignal does **not** aim to predict disasters or replace official decision systems.  
Its purpose is to surface useful signals, prioritize relevant information, explain situations clearly, and suggest concrete actions with supporting sources.

## Use Case

A user wants to know whether there are important risks, alerts, or public-safety signals to monitor in a given region or on a given topic.

Example query types:

- dangerous product recalls
- weather alerts
- pollution or public-health alerts
- fires or industrial accidents
- transport disruptions
- consumer-facing fraud or cyber scams

The system should ideally return:

- risk category
- affected area
- urgency level
- who is concerned
- what to do
- supporting sources

## MVP_v0 Scope

The first milestone focuses on a minimal end-to-end RAG pipeline:

1. ingest a small set of public sources
2. clean and normalize documents
3. split documents into chunks
4. generate embeddings and index them
5. retrieve relevant chunks for a query
6. rerank retrieved candidates
7. generate grounded summaries with sources

The objective of MVP_v0 is to validate the core pipeline and provide a clean base for later structured extraction and evaluation.

## Initial Data Sources

The first version will start with a small number of public sources related to public safety, such as:

- official public alerts
- public recall datasets
- institutional communications
- selected news-like feeds

## Pipeline Overview

SafeSignal follows a standard retrieval-augmented generation pipeline:

- ingestion
- cleaning and metadata extraction
- chunking
- embeddings
- vector indexing
- retrieval
- reranking
- grounded answer generation
- structured extraction
- evaluation

## Tech Direction

The project is currently planned around a modular Cloudflare-based setup for the MVP, with application logic kept explicit rather than hidden behind highly managed RAG abstractions.

Planned infrastructure includes:

- Cloudflare Workers
- Cloudflare D1
- Cloudflare Vectorize
- Cloudflare R2

## Repository Structure

```text
SafeSignal/
├── README.md
├── src/
├── data/
└── docs/
```

This structure will evolve as the project grows.

## Example Output

SafeSignal may return both a textual answer and a structured output such as:

```json
{
  "category": "product recall",
  "location": "France",
  "urgency": "medium",
  "affected_population": "children / families",
  "recommended_actions": [
    "check the recalled product batch",
    "stop using the product",
    "follow official instructions"
  ],
  "evidence": [
    "source 1",
    "source 2"
  ]
}
```

## Limitations

This project does not aim to provide:

- disaster prediction
- real-time emergency response
- production-grade crisis management
- scientifically validated risk scoring from the start

The first versions are intended as an applied LLM / RAG engineering project, not as a critical safety system.

## Why This Project

SafeSignal is meant to be a practical and human-centered LLM project. It is designed to show how retrieval, reranking, grounding, and structured outputs can be combined in a useful public-information setting.

## Roadmap

### MVP_v0
- repository setup
- first source ingestion
- cleaning and metadata extraction
- baseline chunking
- embeddings and vector index
- retrieval
- reranking
- grounded summaries

### Next steps
- structured safety extraction
- lightweight manual evaluation
- urgency and actionability scoring
- source comparison and chunking strategy comparison
- periodic digest generation
