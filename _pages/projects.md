---
layout: single
title: "Projects"
permalink: /projects/
author_profile: true
---

## Uncertainty Quantification and Selective Prediction for Medical LLMs
{: #medical-llms}

*Graduate course project · Foundation Model Engineering, Columbia University · Sep 2026 – Dec 2026*

- Developed a reproducible Python evaluation pipeline for Qwen3-4B medical question answering, benchmarking four MedAbstain variants across 4,028 model-question evaluations to assess predictive accuracy, calibration, uncertainty, and abstention behavior.
- Implemented conformal prediction methods, including Least Ambiguous Classifier (LAC) and Adaptive Prediction Sets (APS), using 301 calibration and 706 evaluation examples, achieving empirical coverage of 89.5% and 90.9%, respectively, against a nominal coverage target of 90%.
- Designed comparative experiments to investigate accuracy–coverage trade-offs, expected calibration error (ECE), and selective prediction performance, establishing reproducible evaluation workflows using PyTorch, Hugging Face, and Weights & Biases.

## Causal Analysis of Anticoagulant Prophylaxis Using MIMIC-IV Data
{: #mimic-iv}

*Undergraduate course project · Causal Analysis, Rice University · Jan 2025 – Apr 2025*

- Analyzed MIMIC-IV–derived EHR data using 12 clinical and demographic covariates; implemented logistic regression, BART, and causal forest models in Python to compare effects of heparin versus enoxaparin on venous thromboembolism outcomes.
- Applied 1:1 propensity-score matching in R to construct a balanced cohort of 622 patients, evaluated covariate balance using standardized mean differences, and estimated confidence intervals through 500 bootstrap resamples.

## NASA (Rice Senior Capstone)
{: #nasa-rice-senior-capstone}

*Machine Learning Engineer Intern · Aug 2025 – Dec 2025 · Houston, TX*

- Developed an autoencoder deep learning model for spacecraft thermal-risk prediction using 9.2M simulation records across 185 flight scenarios and 50K surface points, reducing simulation turnaround from 1 week to under 1 hour while outperforming benchmark methods by 5%.
- Benchmarked 4 deep learning architectures for thermal hotspot prediction, evaluating predictive performance and inference latency to select the best-performing architecture in collaboration with NASA engineers.
- Engineered thermal, spatial, and simulation-derived features and built automated model-training and validation pipelines to standardize feature generation across 185 flight scenarios, improving reproducibility of downstream model experiments.
- Designed a model-validation framework comparing accuracy, latency, and robustness across architectures, enabling quantitative model-selection decisions for safety-critical thermal prediction.

## Finding Products on Real Supermarket Shelves

*Graduate course project · Deep Learning for Computer Vision, Columbia University · Fall 2026*

Explored open-vocabulary product detection, detector distillation, and fine-grained retrieval on a self-collected dataset of supermarket shelf images. The project investigated a two-stage approach combining product localization and visual feature-based retrieval.

## Scalable kNN Text Classification with PySpark

*Rice University · Mar 2024 – Apr 2024*

- Built a distributed k-Nearest Neighbors text-classification pipeline in PySpark on AWS EMR, processing 19,997 documents across 20 categories with RDD transformations and TF-IDF feature engineering.
- Implemented distributed similarity computation and classification logic in Spark, enabling scalable inference across high-dimensional text representations.
- Evaluated model generalization on 8 unseen Wikipedia articles, validating the classifier’s ability to assign out-of-sample documents to predefined topic categories.
