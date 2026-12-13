---
layout: single
title: "Research"
permalink: /research/
author_profile: true
---

<div class="portfolio-page" markdown="0">
<p class="portfolio-intro">Research assistantships in statistical methodology, clinical outcomes, computational social science, and trustworthy machine learning. See <a href="{{ '/publications/' | relative_url }}">Publications</a> for formal citations and manuscript status.</p>
<article class="portfolio-card" id="evlp-lung-transplantation">
<h2>Contemporary Outcomes of Portable EVLP in Lung Transplantation</h2>
<p class="portfolio-meta">Rice University · Research Assistant · Sep 2025–Jan 2026</p>
<div class="portfolio-tags"><span>Clinical outcomes</span><span>Causal inference</span><span>Overlap weighting</span></div>
<p class="portfolio-summary">Clinical outcome analysis of portable ex vivo lung perfusion versus standard cold preservation, using propensity-score overlap weighting to improve cohort comparability.</p>
<details class="portfolio-details"><summary>Research contributions</summary>
<ul class="portfolio-bullets">
<li>Improved comparability of lung-transplant treatment cohorts by applying propensity-score overlap weighting in R, balancing baseline clinical covariates between portable ex vivo lung perfusion (pEVLP) and standard cold-preservation groups to reduce confounding in real-world outcome analyses.</li>
<li>Evaluated treatment effects and post-transplant outcomes using weighted statistical analyses, translating clinical findings into tables and visualizations for multidisciplinary review with transplant physicians and statisticians.</li>
<li>Contributed statistical analyses to a lung-transplant outcomes study as third author, supporting a manuscript submitted to <em>Transplant International</em>.</li>
</ul>
</details>
<div class="portfolio-links"><a class="portfolio-link" href="{{ '/publication/under-review/lung_transplant_pevlp' | relative_url }}">Publication details</a></div>
<p class="portfolio-note">Advisors: Dr. Meng Li and Gabriel Loor, MD.</p>
</article>

<article class="portfolio-card" id="online-conformal-prediction">
<h2>Online Conformal Prediction by Super Learner Ensembling</h2>
<p class="portfolio-meta">Rice University · Research Assistant · May 2024–Jan 2026</p>
<div class="portfolio-tags"><span>Time series</span><span>Conformal prediction</span><span>Ensemble learning</span></div>
<p class="portfolio-summary">Adaptive time-series prediction intervals with online ensembles of ARCH and LSTM models. Simulation results showed 30% narrower intervals versus the best single model and 14% versus AdaHedge while preserving coverage.</p>
<details class="portfolio-details"><summary>Research contributions</summary>
<ul class="portfolio-bullets">
<li>Developed an online Super Learner ensemble combining ARCH and LSTM models for sequential prediction, dynamically updating model weights as new observations arrived.</li>
<li>Integrated online conformal prediction to quantify predictive uncertainty under distribution shift, maintaining target empirical coverage while adapting prediction intervals over time.</li>
<li>Improved prediction interval efficiency by narrowing prediction intervals by 30% vs. the best single model and 14% vs. AdaHedge, while preserving coverage across simulation studies.</li>
</ul>
</details>
<div class="portfolio-links"><a class="portfolio-link" href="{{ '/files/44_Nian_vn23.pdf' | relative_url }}">View research poster (PDF)</a><a class="portfolio-link" href="{{ '/publication/to-be-submitted/superlearner-conformal' | relative_url }}">Manuscript details</a></div>
<p class="portfolio-note">Advisor: Dr. Meng Li · First-author manuscript available upon request.</p>
</article>

<article class="portfolio-card" id="cmap">
<h2>Cultural Mapping Visualization Toolkit (CMAP)</h2>
<p class="portfolio-meta">Rice University · Research Assistant · Aug 2024–Oct 2025</p>
<div class="portfolio-tags"><span>Computational social science</span><span>NLP</span><span>Dementia research</span></div>
<p class="portfolio-summary">Open-source NLP tools for interpreting qualitative health-research text, applied to dementia research spanning 117 interviews and 314 site visits.</p>
<details class="portfolio-details"><summary>Research contributions</summary>
<ul class="portfolio-bullets">
<li>Developed CMAP, an open-source Python NLP toolkit using RoBERTa embeddings, TF-IDF, semantic similarity, and network analysis to extract interpretable patterns from qualitative health-research text.</li>
<li>Applied CMAP to a study of Alzheimer’s disease and related dementias spanning 117 interviews and 314 site visits, mapping shared cultural schemas in narratives from people living with dementia and care-partners.</li>
<li>Translated computational findings into interactive Plotly/Dash visualizations for interdisciplinary researchers, supporting a study published in <em>Social Science &amp; Medicine</em> and demonstrating how computational analysis can complement ethnography in real-world health research.</li>
</ul>
</details>
<div class="portfolio-links"><a class="portfolio-link" href="https://doi.org/10.1016/j.socscimed.2026.119829">Journal article</a><a class="portfolio-link" href="https://doi.org/10.48550/arXiv.2510.16140">Toolkit preprint</a></div>
<p class="portfolio-note">Advisor: Dr. Corey M. Abramson.</p>
</article>

<article class="portfolio-card" id="transformer-interpretability">
<h2>Neuron Redistribution for Multi-Layer Transformer Interpretability</h2>
<p class="portfolio-meta">Rice University · Research Assistant · Mar–Dec 2025</p>
<div class="portfolio-tags"><span>LLMs</span><span>Interpretability</span><span>Regularization</span></div>
<p class="portfolio-summary">Cross-layer regularization to improve transformer interpretability, with reported average improvements of 25% in key-token detection and 4% in model accuracy.</p>
<details class="portfolio-details"><summary>Research contributions</summary>
<ul class="portfolio-bullets">
<li>Fine-tuned Qwen3-1.7B, LLaMA3.1-8B, and GPT-2 baselines on classification (SST-2, IMDB), text generation (WritingPrompts), and math reasoning (GSM8K) tasks in PyTorch.</li>
<li>Implemented cross-layer regularization on high-attention tokens to promote monosemantic representations and on correlated token pairs to manage polysemantic interactions.</li>
<li>Achieved average improvements of 25% in key-token detection and 4% in model accuracy over fine-tuned baselines.</li>
</ul>
</details>
<p class="portfolio-note">Advisor: Dr. Hanjie Chen.</p>
</article>


</div>
