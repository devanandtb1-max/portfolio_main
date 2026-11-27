import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'sales-forecasting-engine',
    number: '01',
    title: 'Sales Forecasting Engine',
    subtitle: 'Time-Series Forecasting · Retail Demand · Automation',
    description:
      'A multi-stage retail demand forecasting and purchase-order pipeline combining Polars feature engineering, two-stage LightGBM models, Amazon Chronos-2 experiments, and n8n/Modal automation.',
    tags: ['Time-Series', 'LightGBM', 'Polars', 'Chronos-2'],
    category: 'Machine Learning',
    repoUrl: 'https://github.com/devanandtb1-max/sales_forcasting',
    overview:
      'A time-series demand forecasting pipeline built around 100 unit-class retail SKUs. It ingests daily POS sales and promotion records into Parquet tables, engineers lag, rolling, calendar, and promotion-uplift features in Polars, generates 15-day demand forecasts using a two-stage LightGBM architecture, and includes zero-shot evaluation experiments with Amazon Chronos-2 alongside n8n, Modal, and Supabase/PostgreSQL workflow integrations.',
    problemStatement:
      'Retail replenishment requires short-horizon SKU demand forecasts that respect data-quality gaps (distinguishing missing POS observations from zero demand), handle overlapping promotions without leakage, and translate predicted unit demand into practical purchase-order quantities subject to MOQ and carton-rounding constraints.',
    solution:
      'Implemented a modular Python pipeline using Polars for strict chronological feature engineering (lags up to 52 weeks, rolling windows, cyclical week-of-year, holiday/school-term flags, and deepest-discount promotion resolution). Demand is modelled with a Poisson LightGBM baseline and a separate promotion-uplift regressor, evaluated on a 13-week walk-forward holdout with WMAPE, and paired with an automated PO logic prototype and serverless Modal HTTP endpoint orchestrated via n8n.',
    implementedFeatures: [
      'Daily JSON-to-Parquet ingestion pipeline preserving unknown/missing demand separately from zero sales',
      'Promotion ingestion resolving overlapping promotional windows by deepest discount and tracking coverage status',
      'Polars weekly aggregation and lag/rolling/calendar feature matrix (70% minimum week completeness threshold)',
      'Two-stage LightGBM model: Poisson-objective baseline demand model + promotion-uplift regressor with safety caps',
      '15-day horizon inference script combining two ISO week predictions into baseline, hybrid, and draft PO CSV/Parquet outputs',
      'PostgreSQL/Supabase schema migration script for sales history, promotions, and deferred PO tables',
      'Local HTTP sample-test API bridge and serverless Modal FastAPI endpoint supporting bundled or caller-supplied datasets',
    ],
    experimentalFeatures: [
      'Zero-shot 15-day forecasting evaluation with Amazon Chronos-2 (PyTorch) preserving NaN observations via attention masking (evaluated on 100 SKUs with WAPE, MAE, and Bias without promotion/price covariates)',
      'n8n sample-test orchestration workflow JSON enforcing sample-mode safety gates before live supplier integrations',
      'Structured markdown knowledge files prepared for downstream RAG explanations',
    ],
    techStack: [
      'Python',
      'LightGBM',
      'Polars',
      'Pandas',
      'NumPy',
      'PyArrow',
      'Amazon Chronos-2',
      'PyTorch',
      'FastAPI',
      'Modal',
      'PostgreSQL',
      'Supabase',
      'n8n',
    ],
    architecture: {
      summary:
        'Chronological pipeline separating data quality, feature engineering, two-stage demand modelling, and sample-test orchestration.',
      nodes: [
        {
          stage: '01 · Ingestion & DQ',
          title: 'Sales & Promotion ETL',
          detail:
            'Flattens daily POS and promotion records into clean Parquet tables while preserving missing observations and unknown promotion periods.',
          tech: 'Polars · PyArrow',
        },
        {
          stage: '02 · Features',
          title: 'Weekly Feature Matrix',
          detail:
            'Builds strictly past-known lag (1–52w) and rolling (4/8/13w) sales features alongside cyclical calendar, holiday, and promotion features.',
          tech: 'Polars · Python',
        },
        {
          stage: '03 · Forecasting',
          title: 'Baseline + Uplift Models',
          detail:
            'Combines a Poisson LightGBM baseline model with a promotion-uplift regressor across a 15-day horizon; benchmarked alongside zero-shot Chronos-2 experiments.',
          tech: 'LightGBM · Chronos-2',
        },
        {
          stage: '04 · Orchestration',
          title: 'API, DB & Workflow Bridge',
          detail:
            'Exposes sample-test inference via Modal FastAPI and local HTTP endpoints, triggered by n8n and backed by PostgreSQL/Supabase.',
          tech: 'Modal · FastAPI · n8n · Supabase',
        },
      ],
    },
    limitations: [
      'Inventory stock-on-hand values in the sample PO scripts are simulated; live ERP/inventory synchronization and supplier lead-time feeds are not connected',
      'Only unit-class SKUs are active in the current dataset snapshot (weight-class Tweedie model training is skipped due to zero surviving rows)',
      'Chronos-2 experiments ran zero-shot without promotion, price, or holiday covariates and on a different evaluation window than weekly LightGBM',
      'Root README describes a generic template layout; the active implementation lives across the model, Chronos experiment, and workflow directories',
    ],
    futureImprovements: [
      'Connect live inventory snapshots, open purchase orders, and verified supplier lead times before enabling production PO generation',
      'Evaluate covariate-aware fine-tuning or ensembling between Chronos-2 and LightGBM',
      'Schedule automated retraining and drift monitoring when new SKU history accumulates',
    ],
    status: 'completed',
    statusLabel: 'Implemented Pipeline + Experimental Modules',
    role: 'ML & Automation Developer',
    previewType: 'forecasting',
  },
  {
    id: 'ai-fir-analysis-system',
    number: '02',
    title: 'AI-Based FIR Analysis System',
    subtitle: 'Legal Document Processing · OCR · NLP',
    description:
      'A legal NLP and document-processing system for analyzing First Information Reports (FIRs) through OCR extraction, rule-based and transformer-based IPC section prediction, and voice draft input.',
    tags: ['OCR', 'NLP', 'Legal-BERT', 'Streamlit'],
    category: 'Natural Language Processing',
    repoUrl: 'https://github.com/devanandtb1-max/AI-Based-FIR-Analysis-System',
    overview:
      'A legal technology project focused on digitizing and structuring First Information Report (FIR) documents. The repository combines a Streamlit multi-tab interface for PDF/image upload, cloud OCR text extraction, and regex/keyword IPC section matching with a FastAPI prototype and verification scripts for Legal-BERT classification, OCR pipelines, and Whisper-based voice-to-FIR transcription.',
    problemStatement:
      'First Information Reports are often scanned or unstructured narrative documents, making manual extraction of incident details and mapping to relevant Indian Penal Code (IPC) sections slow and inconsistent.',
    solution:
      'Built a Streamlit application supporting uploaded PDFs and scanned images (via OCR.space API), structured FIR intake forms, regex/keyword IPC matching, and severity/priority scoring, alongside a minimal FastAPI backend endpoint and standalone integration tests targeting Legal-BERT IPC prediction, EasyOCR/Tesseract extraction, and Whisper voice transcription.',
    implementedFeatures: [
      'Streamlit multi-tab web application (Analyze FIR, Create New FIR, Voice FIR)',
      'PDF text extraction using pypdf and image OCR integration via OCR.space API',
      'Regex and keyword scoring engine for matching explicit IPC citations and crime keywords',
      'Severity and priority mapping based on detected offence keywords',
      'FastAPI prototype server exposing health check (/ping) and /predict_ipc endpoint',
      'Sample criminal records dataset and standalone test scripts for OCR, Legal-BERT, and voice endpoints',
    ],
    experimentalFeatures: [
      'Hybrid Legal-BERT + rule-based IPC classification test suite (test_legal_bert.py) referencing external trained weights',
      'Voice-to-FIR audio recording and Whisper transcription workflow inside Streamlit tab 3',
      'Local EasyOCR / Tesseract fallback OCR pipeline scripts',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'FastAPI',
      'Pydantic',
      'Pandas',
      'pypdf',
      'OCR.space API',
      'Legal-BERT (Experimental)',
      'EasyOCR / Tesseract (Referenced)',
      'Whisper (Experimental)',
    ],
    architecture: {
      summary:
        'Multi-input legal document workflow bridging Streamlit UI, OCR/PDF extraction, IPC section matching, and experimental Legal-BERT/FastAPI services.',
      nodes: [
        {
          stage: '01 · Input',
          title: 'Document, Form & Voice Intake',
          detail:
            'Accepts scanned FIR images, PDFs, structured incident forms, or recorded audio inside the Streamlit interface.',
          tech: 'Streamlit · pypdf',
        },
        {
          stage: '02 · Extraction',
          title: 'OCR & Text Normalization',
          detail:
            'Digitizes uploaded FIR images via OCR.space API (with local EasyOCR/Tesseract test scripts) and parses PDF pages.',
          tech: 'OCR.space · Requests',
        },
        {
          stage: '03 · Analysis',
          title: 'IPC Matching & Classification',
          detail:
            'Scores explicit section citations and offence keywords, with experimental Legal-BERT service hooks for multi-class IPC prediction.',
          tech: 'Python Regex · Legal-BERT',
        },
        {
          stage: '04 · Service API',
          title: 'FastAPI Prototype Endpoint',
          detail:
            'Provides CORS-enabled REST endpoints (/ping, /predict_ipc) structured for frontend-to-model integration.',
          tech: 'FastAPI · Pydantic',
        },
      ],
    },
    limitations: [
      'Trained Legal-BERT model weights, datasets, and the internal backend.services module are excluded via .gitignore or referenced via local paths rather than bundled in the public repo',
      'The committed backend.py /predict_ipc endpoint currently uses placeholder keyword rules pending model integration',
      'fir_app.py references a local CSV dataset path that must be configured per environment',
      'OCR accuracy depends on image clarity and currently targets English FIR text in the committed UI',
    ],
    futureImprovements: [
      'Package and decouple the Legal-BERT service and IPC/CrPC reference JSONs with relative paths and environment config',
      'Replace placeholder rules in backend.py with the trained Legal-BERT inference pipeline',
      'Add regional Indian language OCR and fine-tuned legal named entity recognition',
    ],
    status: 'completed',
    statusLabel: 'Prototype + Experimental NLP Scripts',
    role: 'NLP & Backend Developer',
    previewType: 'fir',
  },
  {
    id: 'customer-behaviour-analytics',
    number: '03',
    title: 'Customer Behaviour Analytics',
    subtitle: 'Business Intelligence · SQL · Power BI',
    description:
      'An end-to-end analytics pipeline transforming customer shopping records in Python, persisting cleaned data to PostgreSQL, and visualizing purchasing patterns in Power BI.',
    tags: ['Power BI', 'PostgreSQL', 'Python', 'DAX'],
    category: 'Data Analytics',
    repoUrl: 'https://github.com/devanandtb1-max/customer_behavior_analysis',
    overview:
      'A business intelligence and exploratory data analysis project built on 3,900 customer shopping transaction records. A Jupyter notebook cleans, normalizes, and engineers demographic and purchase-frequency features using Pandas before loading the dataset into PostgreSQL via SQLAlchemy, powering an interactive single-page Power BI dashboard.',
    problemStatement:
      'Raw customer transaction exports contain inconsistent naming, missing review ratings, redundant promotion flags, and categorical frequency labels that make direct executive reporting difficult without standardized database storage and BI measures.',
    solution:
      'Built a Python ETL notebook that cleans and standardizes columns, bins customer ages into demographic cohorts, maps purchase-frequency strings to numeric day intervals, removes redundant columns, and loads the resulting table into PostgreSQL for consumption by a Power BI report containing KPI cards, charts, and dynamic slicers.',
    implementedFeatures: [
      'Exploratory data analysis and preprocessing in Jupyter Notebook across 3,900 customer records (18 attributes)',
      'Age-group categorization and numeric mapping of categorical purchase frequencies (Weekly to Annually)',
      'Redundancy verification confirming and removing duplicate promo_code_used vs discount_applied fields',
      'Automated table export to PostgreSQL via SQLAlchemy and psycopg2-binary',
      'Interactive Power BI report (.pbix) with 13 visual containers, including KPI cards (purchase amount, review rating, customer count)',
      'Visualizations for subscription status breakdown, review-rating purchase trends, item popularity, discount usage, age groups, and interactive slicers (subscription, gender, category)',
    ],
    experimentalFeatures: [
      'Planned predictive modelling extensions documented in README (RFM segmentation, sales forecasting, CLV analysis)',
    ],
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Jupyter Notebook',
      'PostgreSQL',
      'SQL',
      'SQLAlchemy',
      'psycopg2',
      'Microsoft Power BI',
      'DAX',
      'Power Query',
    ],
    architecture: {
      summary:
        'Three-stage BI pipeline from raw CSV preprocessing in Python to PostgreSQL storage and Power BI visual reporting.',
      nodes: [
        {
          stage: '01 · Raw Dataset',
          title: 'Customer Transactions CSV',
          detail:
            '3,900 shopping records covering demographics, categories, purchase amounts, review ratings, discounts, and subscription status.',
          tech: 'CSV · 18 Attributes',
        },
        {
          stage: '02 · Python ETL',
          title: 'Cleaning & Feature Mapping',
          detail:
            'Normalizes headers, bins age groups, converts purchase frequency labels to numeric days, and removes redundant columns.',
          tech: 'Pandas · NumPy · Jupyter',
        },
        {
          stage: '03 · Storage',
          title: 'PostgreSQL Data Table',
          detail:
            'Writes the transformed DataFrame into a relational PostgreSQL database table via SQLAlchemy.',
          tech: 'PostgreSQL · SQLAlchemy',
        },
        {
          stage: '04 · BI Dashboard',
          title: 'Interactive Power BI Report',
          detail:
            'Renders 13 visual elements including DAX KPI cards, subscription donut charts, category/item breakdowns, and slicers.',
          tech: 'Power BI · DAX · Power Query',
        },
      ],
    },
    limitations: [
      'RFM segmentation, churn prediction, and forecasting listed in repository topics/future roadmap are not implemented in the current notebook or dashboard',
      'Power BI report requires Power BI Desktop connected to a local PostgreSQL instance to refresh live queries',
      'Notebook contains hardcoded local CSV path and local database connection parameters suited for local demonstration only',
    ],
    futureImprovements: [
      'Implement RFM customer segmentation and unsupervised clustering in Python',
      'Add customer lifetime value (CLV) and churn-risk indicators',
      'Externalize database credentials via environment variables and publish Power BI Service web views',
    ],
    status: 'completed',
    statusLabel: 'Implemented ETL + Power BI Report',
    role: 'Data Analyst',
    previewType: 'analytics',
  },
  {
    id: 'ai-personalized-health-coach',
    number: '04',
    title: 'AI Personalized Health Coach',
    subtitle: 'Machine Learning · TensorFlow · Early Prototype',
    description:
      'An early-stage TensorFlow/Keras regression prototype exploring personalized weekly workout intensity prediction from user fitness attributes.',
    tags: ['TensorFlow', 'Keras', 'scikit-learn', 'Prototype'],
    category: 'Machine Learning',
    repoUrl: 'https://github.com/devanandtb1-max/AI-Personalized-Health-Coach',
    overview:
      'An initial machine learning implementation demonstrating the core predictive module for a personalized health coach concept. The repository currently consists of a standalone Python script (`workout_intensity_predictor.py`) that builds, trains, and evaluates a feedforward neural network in TensorFlow/Keras to predict recommended weekly workout intensity (hours) from age, fitness level, and current activity hours.',
    problemStatement:
      'Generic workout guidelines fail to adapt to an individual’s baseline fitness level and current weekly activity. The project explores using neural regression models as a foundation for personalized workout intensity recommendations.',
    solution:
      'Implemented a modular TensorFlow/Keras `Sequential` regression pipeline (`Dense(32, relu)` -> `Dense(16, relu)` -> `Dense(1, linear)`) paired with `scikit-learn` train/test splitting and `StandardScaler` feature normalization to predict weekly workout hours on sample user profiles.',
    implementedFeatures: [
      'Feedforward neural network regression model built with TensorFlow/Keras (Adam optimizer, MSE loss, MAE evaluation metric)',
      'Feature preprocessing using scikit-learn train_test_split and StandardScaler standardization',
      'Sample inference demonstrating predicted weekly workout hours for a new user input vector',
      'Minimal dependency setup documented in requirements.txt (numpy, tensorflow, scikit-learn)',
    ],
    experimentalFeatures: [
      'Proof-of-concept training loop running on a 6-record simulated NumPy dataset (`age`, `fitness_level`, `avg_weekly_activity_hours`)',
      'Broader application modules outlined in README (nutrition guidance, NLP mental wellness support, wearable telemetry, reinforcement learning feedback loop) are conceptual and not yet implemented in code',
    ],
    techStack: [
      'Python',
      'TensorFlow',
      'Keras',
      'scikit-learn',
      'NumPy',
    ],
    architecture: {
      summary:
        'Single-module neural regression script preprocessing user fitness features and predicting weekly workout intensity.',
      nodes: [
        {
          stage: '01 · Input Features',
          title: 'Simulated User Metrics',
          detail:
            'NumPy feature vectors representing user age, self-rated fitness level (1–10), and average weekly activity hours.',
          tech: 'NumPy',
        },
        {
          stage: '02 · Preprocessing',
          title: 'Split & Standardization',
          detail:
            'Divides data into train/test splits and applies zero-mean, unit-variance feature scaling.',
          tech: 'scikit-learn',
        },
        {
          stage: '03 · Neural Network',
          title: 'Keras Sequential Regressor',
          detail:
            'Three-layer dense network (32 → 16 → 1 linear output) trained with Adam optimizer and MSE loss.',
          tech: 'TensorFlow · Keras',
        },
        {
          stage: '04 · Output',
          title: 'Workout Intensity Prediction',
          detail:
            'Evaluates test MAE and outputs recommended weekly workout intensity hours for sample user profiles.',
          tech: 'Python CLI',
        },
      ],
    },
    limitations: [
      'Currently trained and evaluated only on a tiny 6-sample simulated dataset — not suitable for real-world or clinical recommendations',
      'No web/mobile frontend, API server, user database, wearable integration, or nutrition/NLP modules exist in the codebase yet',
      'Intended strictly as an early foundational ML prototype, not a healthcare platform',
    ],
    futureImprovements: [
      'Train and validate on larger, ethically sourced longitudinal fitness datasets',
      'Build a REST API (FastAPI) and interactive user interface around the prediction model',
      'Implement modular nutrition and habit-tracking pipelines only after clinical/domain validation',
    ],
    status: 'in-progress',
    statusLabel: 'Early Prototype (Foundational ML Script)',
    role: 'ML Developer',
    previewType: 'health',
  },
  {
    id: 'nfc-digital-wallet',
    number: '05',
    title: 'NFC Digital Wallet (PoC)',
    subtitle: 'Web NFC · React · TypeScript · Proof of Concept',
    description:
      'A proof-of-concept smart wallet and contactless NFC digital identity web application exploring Web NFC NDEF tag writing, QR sharing, vCard export, and Supabase persistence.',
    tags: ['TypeScript', 'React', 'Web NFC', 'Proof of Concept'],
    category: 'Web & Hardware PoC',
    repoUrl: 'https://github.com/devanandtb1-max/wallet-phase-1-nfc',
    overview:
      'A Phase 1 proof-of-concept web application exploring contactless NFC profile exchange and digital wallet UX. Built with React 19, TypeScript, and Vite, it allows users to customize a 3D flippable digital identity card, write profile URLs to physical NFC tags via the browser Web NFC API, generate QR codes, export RFC 2426 vCard (.vcf) files, and capture shared contact leads with localStorage and optional Supabase sync.',
    problemStatement:
      'Traditional paper business cards and manual contact entry introduce friction during networking, while contactless NFC workflows require clean fallback paths (QR codes, downloadable vCards, and offline local caching) across devices that lack hardware Web NFC support.',
    solution:
      'Created a mobile-first React + TypeScript application wrapping browser `NDEFReader` tag-writing behind capability checks, paired with QR code generation, `.vcf` contact downloads, lead-exchange modals, a Supabase-backed authentication/storage layer with localStorage fallback, and simulated smart-wallet status screens.',
    implementedFeatures: [
      'Web NFC API (`NDEFReader`) writer utility to encode profile URLs onto physical NFC tags on supported Android Chrome devices',
      'Interactive 3D flippable digital profile card with multiple visual themes and custom theme editor',
      'Dynamic QR code modal generation (`qrcode`) and RFC 2426 `.vcf` vCard contact file download',
      'Contact lead exchange modal and leads inbox persisted in localStorage with optional Supabase sync',
      'Protected profile editor and authentication flow supporting Supabase Auth or local mock mode',
    ],
    experimentalFeatures: [
      'Simulated smart-wallet hardware dashboard, activity feed, battery/proximity status cards, and rule-based chatbot UI (`HomePage`, `ActivityPage`, `ChatbotModal`)',
      'Phase 2+ payment, WebAuthn biometric, and settlement architecture described in root README is conceptual roadmap only — not a live payment processor',
    ],
    techStack: [
      'TypeScript',
      'React 19',
      'Vite',
      'React Router',
      'Web NFC API',
      'QRCode',
      'vCard (RFC 2426)',
      'Supabase',
      'CSS',
    ],
    architecture: {
      summary:
        'Client-first React + TypeScript SPA combining Web NFC / QR / vCard exchange utilities with localStorage and optional Supabase persistence.',
      nodes: [
        {
          stage: '01 · UI Layer',
          title: 'Smart Wallet & Card Views',
          detail:
            'Mobile-first React Router pages for dashboard, 3D digital card, profile editor, activity, and settings.',
          tech: 'React 19 · TypeScript',
        },
        {
          stage: '02 · Contactless & Export',
          title: 'Web NFC, QR & vCard',
          detail:
            'Writes NDEF URL payloads via window.NDEFReader, generates QR data URLs, and builds downloadable .vcf contact files.',
          tech: 'Web NFC · qrcode',
        },
        {
          stage: '03 · Persistence',
          title: 'LocalStorage + Supabase',
          detail:
            'Reads and saves profiles and captured leads via Supabase when env keys are configured, falling back seamlessly to localStorage.',
          tech: 'Supabase · LocalStorage',
        },
      ],
    },
    limitations: [
      'Proof-of-concept only — does not implement real financial card tokenization, EMV payment rails, or live BLE wallet hardware telemetry',
      'Web NFC writing (`NDEFReader`) is restricted to supported browsers such as Google Chrome on NFC-enabled Android devices',
      'Root README references Next.js/Tailwind from an earlier architectural outline, whereas the working implementation is React + Vite + custom CSS',
    ],
    futureImprovements: [
      'Add WebAuthn passkey verification and hardware reader compatibility testing',
      'Connect real BLE proximity hardware telemetry if transitioning beyond digital card sharing',
      'Implement server-side rate limiting and verified public profile URLs',
    ],
    status: 'proof-of-concept',
    statusLabel: 'Phase 1 Proof of Concept',
    role: 'Full-Stack Frontend Developer',
    previewType: 'nfc',
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
