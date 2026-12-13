---
layout: single
title: "Projects"
permalink: /projects/
author_profile: true
---

<div class="portfolio-page" markdown="0">
<p class="portfolio-intro">Selected projects in human-centered product design, biomedical data science, machine learning, and scalable analytics.</p>
<article class="portfolio-card" id="game-diffusion">
<h2>Game Diffusion: Interactive Web Application</h2>
<p class="portfolio-meta">Rice Machine Learning Club · Front-End Developer · Dec 2024–Mar 2025</p>
<div class="portfolio-tags"><span>React</span><span>JavaScript</span><span>HTML Canvas</span><span>React Router</span><span>Human–AI interaction</span></div>
<p class="portfolio-summary">A collaborative browser-based prototype for AI-assisted game asset design. The application combines freehand sketch input, text prompts, asset previews, and an interactive drag-and-drop map editor.</p>
<div class="portfolio-links portfolio-materials"><a class="portfolio-link material-link" href="https://github.com/victorianian610/Game-Diffusion-Project" target="_blank" rel="noopener">View GitHub repository <span aria-hidden="true">↗</span></a> <a class="portfolio-link material-link" href="{{ '/files/Game_Diffusion_Workflow.png' | relative_url }}" target="_blank" rel="noopener">View full-size demo <span aria-hidden="true">↗</span></a></div>
<figure style="margin:1rem 0;">
<a href="{{ '/files/Game_Diffusion_Workflow.png' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/files/Game_Diffusion_Workflow.png' | relative_url }}" alt="Four-step Game Diffusion workflow: game selection, character sketch and prompt, asset preview, and drag-and-drop map editing" loading="lazy" style="width:100%;height:auto;border:1px solid #dce3e9;border-radius:8px;"></a>
<figcaption class="portfolio-note">Frontend workflow demonstration using bundled sample assets; no live model inference. The updated demo interface was prepared for portfolio presentation.</figcaption>
</figure>
<details class="portfolio-details"><summary>Technical features and contributions</summary>
<ul class="portfolio-bullets">
<li>Developed a multi-page React application using JavaScript, HTML/CSS, and React Router, building reusable components for AI-assisted game asset design, sketch and text prompt input, and interactive asset previews.</li>
<li>Implemented HTML Canvas drawing tools and a drag-and-drop map editor using JavaScript event handling and dynamic DOM manipulation, enabling user-driven visual content creation.</li>
<li>The team prototype also includes sign-up and sign-in interfaces with Google OAuth, REST API requests, and client-side state management.</li>
</ul>
</details>
<p class="portfolio-note">Team project · Original development: 2024–2025. Demo screenshots show the frontend prototype, not an end-to-end deployed image-generation service.</p>
</article>

<article class="portfolio-card" id="communa">
<h2>Communa: Human-Centered Product Design</h2>
<p class="portfolio-meta">Rice Design-a-thon · UI/UX Designer &amp; Project Lead · Feb–Mar 2025</p>
<div class="portfolio-tags"><span>UI/UX</span><span>Figma</span><span>User research</span><span>Interaction design</span></div>
<p class="portfolio-summary">Staying Human in the Age of AI — a social mapping application concept designed to help people discover public spaces, local events, and meaningful opportunities for real-world interaction. Our four-person team used insights from 200 user survey responses to inform the product design.</p>
<div class="portfolio-links portfolio-materials"><a class="portfolio-link material-link" href="https://devpost.com/software/communa-wmb9y3" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M13 5h6v6M19 5l-9 9M19 14v5H5V5h5" stroke-linecap="round" stroke-linejoin="round"/></svg>View Devpost <span aria-hidden="true">↗</span></a> <a class="portfolio-link material-link" href="{{ '/files/Communa_Product_Portfolio.pdf' | relative_url }}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" stroke-linecap="round" stroke-linejoin="round"/></svg>View product portfolio (PDF) <span aria-hidden="true">↗</span></a></div>
<details class="portfolio-details"><summary>Design process and contributions</summary>
<ul class="portfolio-bullets">
<li>Led a four-person team in designing a social mapping application, leveraging 200 user survey responses and competitive analysis to identify user pain points, define product requirements, and develop high-fidelity interactive prototypes in Figma.</li>
<li>Designed and iterated on end-to-end user journeys, including personalized onboarding, event discovery, advanced filtering, contextual map previews, and social engagement features, refining interface usability through user flow testing.</li>
</ul>
</details>
<p class="portfolio-note">Deliverable: high-fidelity interactive product prototype and design portfolio.</p>
</article>

<article class="portfolio-card" id="medical-llms">
<h2>Building a Trustworthy Small Model for Medical Question Answering</h2>
<p class="portfolio-meta">Columbia University · Foundation Model Engineering · Sep–Dec 2026</p>
<div class="portfolio-tags"><span>Medical NLP</span><span>Conformal prediction</span><span>Calibration</span></div>
<p class="portfolio-summary">A team project on whether a small language model can be tuned on a single GPU for medical multiple-choice question answering, with attention to reliability and abstention. My conformal prediction evaluation achieved 89.5% (LAC) and 90.9% (APS) empirical coverage against a 90% target.</p>
<div class="portfolio-links portfolio-materials"><a class="portfolio-link material-link" href="{{ '/files/Medical_LLM_Final_Presentation.pdf' | relative_url }}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" stroke-linecap="round" stroke-linejoin="round"/></svg>View slides (PDF) <span aria-hidden="true">↗</span></a></div>
<details class="portfolio-details"><summary>My contributions</summary>
<ul class="portfolio-bullets">
<li>Developed a reproducible Python evaluation pipeline for Qwen3-4B medical question answering, benchmarking four MedAbstain variants across 4,028 model-question evaluations to assess predictive accuracy, calibration, uncertainty, and abstention behavior.</li>
<li>Implemented conformal prediction methods, including Least Ambiguous Classifier (LAC) and Adaptive Prediction Sets (APS), using 301 calibration and 706 evaluation examples, achieving empirical coverage of 89.5% and 90.9%, respectively, against a nominal coverage target of 90%.</li>
<li>Designed comparative experiments to investigate accuracy–coverage trade-offs, expected calibration error (ECE), and selective prediction performance, establishing reproducible evaluation workflows using PyTorch, Hugging Face, and Weights &amp; Biases.</li>
</ul>
</details>

<p class="portfolio-note">Team: Taylor Le Lievre, Bella Wang, Victoria Nian, Woohyeon Her, Zhicheng Jiang. The contribution details include my evaluation work; the presentation covers the broader team project.</p>
</article>

<article class="portfolio-card" id="mimic-iv">
<h2>Comparing Unfractionated Heparin and Enoxaparin Prophylaxis to the Occurrence of Venous Thromboembolism among Patients in Surgical ICU</h2>
<p class="portfolio-meta">Rice University · STAT 530 Causal Analysis · Jan–Apr 2025</p>
<div class="portfolio-tags"><span>EHR data</span><span>Causal inference</span><span>Propensity scores</span></div>
<p class="portfolio-summary">An observational study comparing anticoagulant prophylaxis and venous thromboembolism outcomes using MIMIC-IV–derived data, including a matched cohort of 622 patients.</p>
<div class="portfolio-links portfolio-materials"><a class="portfolio-link material-link" href="{{ '/files/STAT530_Causal_Analysis_Slides.pdf' | relative_url }}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" stroke-linecap="round" stroke-linejoin="round"/></svg>View slides (PDF) <span aria-hidden="true">↗</span></a></div>
<details class="portfolio-details"><summary>Methods and analysis</summary>
<ul class="portfolio-bullets">
<li>Analyzed MIMIC-IV–derived EHR data using 12 clinical and demographic covariates; implemented logistic regression, BART, and causal forest models in Python to compare effects of heparin versus enoxaparin on venous thromboembolism outcomes.</li>
<li>Applied 1:1 propensity-score matching in R to construct a balanced cohort of 622 patients, evaluated covariate balance using standardized mean differences, and estimated confidence intervals through 500 bootstrap resamples.</li>
</ul>
</details>
<p class="portfolio-note">Team: Amber Hu and Victoria Nian · Instructor: Dr. Chad Shaw.</p>
</article>

<article class="portfolio-card" id="supermarket-vision">
<h2>Finding Products on Real Supermarket Shelves</h2>
<p class="portfolio-meta">Columbia University · Deep Learning for Computer Vision · Fall 2026</p>
<div class="portfolio-tags"><span>Computer vision</span><span>Object detection</span><span>Retrieval</span></div>
<p class="portfolio-summary">Explored open-vocabulary product detection, detector distillation, and fine-grained retrieval on a self-collected dataset of supermarket shelf images. The project investigated a two-stage approach combining product localization and visual feature-based retrieval.</p>
</article>

<article class="portfolio-card" id="pyspark-knn">
<h2>Scalable kNN Text Classification with PySpark</h2>
<p class="portfolio-meta">Rice University · Mar–Apr 2024</p>
<div class="portfolio-tags"><span>PySpark</span><span>NLP</span><span>Distributed computing</span></div>
<p class="portfolio-summary">Distributed text classification using TF-IDF representations and k-nearest neighbors.</p>
<details class="portfolio-details"><summary>Technical details</summary>
<ul class="portfolio-bullets">
<li>Built a distributed k-Nearest Neighbors text-classification pipeline in PySpark on AWS EMR, processing 19,997 documents across 20 categories with RDD transformations and TF-IDF feature engineering.</li>
<li>Implemented distributed similarity computation and classification logic in Spark, enabling scalable inference across high-dimensional text representations.</li>
<li>Evaluated model generalization on 8 unseen Wikipedia articles, validating the classifier’s ability to assign out-of-sample documents to predefined topic categories.</li>
</ul>
</details>
</article>


</div>
