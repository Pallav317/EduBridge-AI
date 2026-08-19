# EduBridge AI — Equitable Education Access

## 1. Problem
Many learners have access to educational content but not to the right explanation at the right level and in the language they understand. Teachers in under-resourced settings also need simple signals showing which learners may be falling behind.

## 2. Solution
EduBridge AI is an adaptive learning assistant that:
- detects a likely concept gap from a learner's question,
- explains the concept step-by-step,
- adapts the explanation to learner level and language,
- recommends a next practice step,
- gives teachers simple intervention signals from learner patterns.

### Core workflow
**Ask → Detect learning gap → Adapt explanation → Practice → Update learning signal**

## 3. Prototype
This Phase 1 prototype is a browser-based functional demonstration. It can be run locally with no build tools.

### Run locally
1. Download/clone this repository.
2. Open `index.html` in a modern browser.
3. Select language and learner level.
4. Try a quick example or type a doubt.
5. Observe the detected gap, explanation and next practice recommendation.
6. Scroll to the Teacher Insight section to see intervention signals.

### Optional local server
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## 4. Why it addresses equitable access
- **Language access:** English, Hindi and Hinglish modes are represented in the prototype.
- **Personalization:** learner level changes the tutoring context.
- **Low-resource friendly:** lightweight browser interface and no mandatory app installation.
- **Teacher support:** repeated-error and mastery signals can help prioritize intervention.
- **Open-content compatible:** the architecture can connect to open textbooks/public educational resources through retrieval and citations.

## 5. AI/technical architecture — intended production version
1. Learner query
2. Language detection / translation layer
3. Concept-gap classifier
4. Retrieval from open/public educational resources
5. LLM explanation generator with source citations
6. Adaptive practice generator
7. Learner mastery profile
8. Teacher insight dashboard

The current submission is a front-end prototype demonstrating the product workflow. The AI responses in this lightweight prototype are simulated/rule-based so the demo works without external API keys.

## 6. Scalability & feasibility
A production deployment can use:
- a public/open educational corpus,
- embeddings + vector database for retrieval,
- an LLM for grounded explanations,
- a learner profile database,
- analytics for mastery and intervention signals,
- multilingual speech/text layers for low-literacy or accessibility scenarios.

## 7. Evaluation alignment
- **Innovation:** one loop connecting doubt resolution, adaptation, practice and teacher intervention.
- **Technical implementation:** working responsive web prototype and modular AI architecture.
- **Feasibility:** lightweight MVP with a clear path to RAG + LLM integration.
- **Scalability:** language- and subject-agnostic architecture.
- **Code quality:** separated HTML/CSS/JS with documented purpose.
- **Presentation:** prototype includes learner and teacher views.

## 8. Demo video
Record a screen capture of the following flow:
1. Open EduBridge AI landing page.
2. Explain the education access problem in 15–20 seconds.
3. Select Hindi/Hinglish and Beginner.
4. Ask the algebra example.
5. Show detected learning gap + step-by-step explanation.
6. Ask a science question.
7. Show the adaptive response.
8. Show Teacher Insight and explain intervention signals.
9. Close with the production architecture and impact.

Keep the video comfortably below the 10-minute maximum.

## 9. Team
Add your actual team member names, college/institution and contact details before final submission.

## 10. Submission checklist
- [ ] Prototype link (or local-run instructions)
- [ ] GitHub repository
- [ ] README
- [ ] Demo video ≤ 10 minutes
- [ ] Actual team details added
