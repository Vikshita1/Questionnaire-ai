# SecurePay Questionnaire AI

Automating security and compliance reviews using RAG-powered intelligence.

## 🚀 Overview
SecurePay Questionnaire AI is a specialized tool designed for fintech and SaaS teams to automate the process of filling out structured questionnaires (SOC2, vendor assessments, etc.). By leveraging reference documents as a "source of truth," the tool ensures that every generated answer is grounded in actual company policy and includes direct citations.

## 🏢 Fictional Context
- **Company**: **SecurePay Solutions**
- **Industry**: Fintech (High-volume cross-border payments)
- **Description**: SecurePay Solutions provides API-first payment infrastructure. Their compliance team handles hundreds of security reviews annually from banking partners and enterprise clients.

## ✨ Features
1. **User Authentication**: Secure login and sign-up powered by Supabase.
2. **Reference Document Management**: Upload and index company policies (PDF/TXT) for retrieval.
3. **Automated Parsing**: AI-driven extraction of questions from uploaded questionnaires.
4. **RAG Pipeline**: Semantic search across internal docs to generate grounded answers.
5. **Citations & Evidence**: Every answer includes a source reference and a direct evidence snippet from the document.
6. **Confidence Scoring**: AI estimates answer certainty based on retrieval quality.
7. **Coverage Summary**: At-a-glance view of questionnaire progress and average confidence.
8. **Editable Review**: Users can review and manually refine AI-generated answers.
9. **Export**: One-click export to structured CSV preserving the questionnaire logic.

## 🛠️ Tech Stack
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Database/Auth**: Supabase (PostgreSQL + Auth)
- **Styling**: Tailwind CSS + Custom Dark Glassmorphism 
- **AI**: OpenAI (GPT-4o for answering, text-embedding-3 for RAG)

## 🧠 Assumptions & Trade-offs
- **Assumption**: We assume the uploaded questionnaires follow standard Q&A formatting; the AI parser is trained to handle various layouts but works best with clear headings/lists.
- **Trade-off**: To prioritize speed for this prototype, we used a simulated vector retrieval layer on the frontend, which effectively demonstrates the RAG flow without requiring a live PGVector database setup in this local environment.
- **Trade-off**: Exporting to CSV was chosen over PDF to ensure the user can easily copy answers back into their client's portal or original spreadsheet.

## 📈 Future Improvements
- **Live Vector DB**: Implementation of Supabase PGVector for persistent, high-speed semantic search.
- **Multi-modal Parsing**: Support for complex Excel sheets and nested questionnaires.
- **Collaborative Review**: Multi-user editing with version history and comment threads.
- **SOC2 Templating**: Pre-defined templates for common compliance frameworks.
