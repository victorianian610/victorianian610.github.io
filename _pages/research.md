---
layout: single
title: "Research"
permalink: /research/
author_profile: true
---

My research spans statistical learning, uncertainty quantification, causal inference, and trustworthy machine learning. For citations and manuscript status, see [Publications & Manuscripts]({{ '/publications/' | relative_url }}).

## Contemporary Outcomes of Portable EVLP in Lung Transplantation
{: #evlp-lung-transplantation}

*Research Assistant · Rice University · Sep 2025 – Jan 2026*  
Advisors: Dr. Meng Li and M.D. Gabriel Loor

- Improved comparability of lung-transplant treatment cohorts by applying propensity-score overlap weighting in R, balancing baseline clinical covariates between portable ex vivo lung perfusion (pEVLP) and standard cold-preservation groups to reduce confounding in real-world outcome analyses.
- Evaluated treatment effects and post-transplant outcomes using weighted statistical analyses, translating clinical findings into tables and visualizations for multidisciplinary review with transplant physicians and statisticians.
- Contributed statistical analyses to a lung-transplant outcomes study as third author, supporting a manuscript submitted to *Transplant International*.

## Online Conformal Prediction by Super Learner Ensembling
{: #online-conformal-prediction}

*Research Assistant · Rice University · May 2024 – Jan 2026*  
Advisor: Dr. Meng Li

- Developed an online Super Learner ensemble combining ARCH and LSTM models for sequential prediction, dynamically updating model weights as new observations arrived.
- Integrated online conformal prediction to quantify predictive uncertainty under distribution shift, maintaining target empirical coverage while adapting prediction intervals over time.
- Improved prediction interval efficiency by narrowing prediction intervals by 30% vs. the best single model and 14% vs. AdaHedge, while preserving coverage across simulation studies.

[Poster]({{ '/files/44_Nian_vn23.pdf' | relative_url }}) · First-author manuscript available upon request.

## Cultural Mapping Visualization Toolkit (CMAP)

*Research Assistant · Rice University · Aug 2024 – Oct 2025*  
Advisor: Dr. Corey M. Abramson

- Developed CMAP, an open-source Python NLP toolkit using RoBERTa embeddings, TF-IDF, semantic similarity, and network analysis to extract interpretable patterns from qualitative health-research text.
- Applied CMAP to a study of Alzheimer’s disease and related dementias spanning 117 interviews and 314 site visits, mapping shared cultural schemas in narratives from people living with dementia and care-partners.
- Translated computational findings into interactive Plotly/Dash visualizations for interdisciplinary researchers, supporting a study published in *Social Science & Medicine* and demonstrating how computational analysis can complement ethnography in real-world health research.

[Journal article](https://doi.org/10.1016/j.socscimed.2026.119829) · [Toolkit preprint](https://doi.org/10.48550/arXiv.2510.16140)

## Neuron Redistribution for Multi-Layer Transformer Interpretability

*Research Assistant · Rice University · Mar 2025 – Dec 2025*  
Advisor: Dr. Hanjie Chen

- Fine-tuned Qwen3-1.7B, LLaMA3.1-8B, and GPT-2 baselines on classification (SST-2, IMDB), text generation (WritingPrompts), and math reasoning (GSM8K) tasks in PyTorch.
- Implemented cross-layer regularization on high-attention tokens to promote monosemantic representations and on correlated token pairs to manage polysemantic interactions.
- Achieved average improvements of 25% in key-token detection and 4% in model accuracy over fine-tuned baselines.
