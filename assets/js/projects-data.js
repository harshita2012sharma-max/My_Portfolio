/* =========================================================
   Portfolio content — edit text here, the page updates itself.
   FEATURED_PROJECTS → "Work that thinks" stacking cards (AI / ML)
   AUTOMATIONS       → "Automations" pipeline cards
   ========================================================= */
const GH = "https://github.com/harshita2012sharma-max/";

window.FEATURED_PROJECTS = [
  {
    title: "Doc2Bot",
    img: "assets/img/projects/doc2bot.webp",
    tag: "RAG Platform",
    art: "rag",
    summary: "A no-code platform where a business uploads its documents and gets its own branded AI chatbot, embeddable on any website with a single line of script.",
    points: [
      "Background ingestion with Celery: documents are chunked and embedded with BGE-M3 into PostgreSQL + pgvector",
      "Hybrid search (vector + keyword) with reranking; answers stream back with page-level citations",
      "AutoRAG self-tunes chunk size and top-k per bot; multi-tenant workspaces, per-bot API keys, strict data isolation"
    ],
    stack: ["FastAPI", "PostgreSQL + pgvector", "Celery", "Redis", "MinIO / S3", "LiteLLM", "BGE-M3", "Next.js"],
    repo: null
  },
  {
    title: "Touchstone",
    img: "assets/img/projects/touchstone.webp",
    tag: "LLM Evaluation · PyPI",
    art: "eval",
    summary: "An open-source toolkit that measures how well any AI model understands Hindi and Hinglish, using small, fair, reproducible exams: 11 tasks, 350 questions, one command.",
    points: [
      "Published on PyPI as touchstone-llm, with a web UI, a Colab notebook and a Hugging Face Space",
      "Scores the final answer and the reasoning separately; saves every prompt and reply for audit",
      "CI on GitHub Actions; clear per-task reports that make model comparisons easy"
    ],
    stack: ["Python", "Hugging Face", "Transformers", "PyPI", "GitHub Actions", "HF Spaces"],
    repo: GH + "Touchstone"
  },
  {
    title: "SciNote",
    img: "assets/img/projects/scinote.webp",
    tag: "RAG Tutor",
    art: "book",
    summary: "An AI science notebook for students in Classes 6–10 that answers questions from NCERT and reference books, in English or Hindi.",
    points: [
      "Retrieval over textbook content with chapter-level citations, so students can check every answer",
      "Class-wise filtering keeps answers at the right level for each student",
      "Chat history and a notebook-style interface built for revision"
    ],
    stack: ["Python", "RAG", "Vector Search", "LLM APIs", "Embeddings"],
    repo: null
  },
  {
    title: "FIR Crime Intelligence Dashboard",
    img: "assets/img/projects/fir.webp",
    tag: "OCR + Geo Analytics",
    art: "map",
    summary: "Turns piles of scanned police FIR PDFs into structured data and a live crime-analytics dashboard, cutting hours of manual data entry.",
    points: [
      "PyMuPDF splits PDFs into pages; OpenCV cleans them (grayscale, denoise, adaptive threshold) before Tesseract OCR",
      "Custom parsers pull FIR number, date, district, IPC section and crime type from the raw text",
      "Leaflet heatmap of crime hotspots plus Chart.js trends; one-click Excel export, served with FastAPI"
    ],
    stack: ["Python", "OpenCV", "Tesseract OCR", "PyMuPDF", "FastAPI", "Leaflet", "Chart.js"],
    repo: GH + "opencv_ocr_project_2"
  },
  {
    title: "Medicine Scan & Safety Check",
    img: "assets/img/projects/medicine.webp",
    tag: "OCR + ML · Healthcare",
    art: "docs",
    summary: "Point a camera at a medicine strip or prescription and get the medicine name, possible drug interactions, a danger level and safer substitutes in seconds.",
    points: [
      "OpenCV clean-up plus EasyOCR reads blurry, curved packaging text; RapidFuzz fixes OCR spelling against a medicine list",
      "scispaCy pulls drug names out of free text; an interaction checker flags risky combinations",
      "Two trained models (XGBoost / scikit-learn) score the danger level and suggest safe substitutes, served through FastAPI"
    ],
    stack: ["Python", "OpenCV", "EasyOCR", "scispaCy", "RapidFuzz", "XGBoost", "FastAPI"],
    repo: GH + "Medicine_scan_ocr-project"
  },
  {
    title: "Predictive Maintenance Platform",
    img: "assets/img/projects/maintenance.webp",
    tag: "Machine Learning",
    art: "wave",
    summary: "Predicts equipment failures from sensor data so maintenance can be scheduled before breakdowns happen.",
    points: [
      "Time-series feature engineering from sensor streams (rolling stats, trends, thresholds)",
      "Trained and compared classifiers, with error analysis on precision and recall",
      "Predictions served through a FastAPI endpoint with a simple monitoring view"
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "FastAPI"],
    repo: GH + "PROJECT-Predictive-Maintenance-Platform-Using-Machine-Learning-"
  },
  {
    title: "Inventory Demand Forecasting",
    img: "assets/img/projects/inventory.webp",
    tag: "Forecasting",
    art: "bars",
    summary: "Forecasts future product demand and automatically raises reorder alerts to prevent both stockouts and overstocking.",
    points: [
      "Demand models trained on historical sales with seasonality features",
      "Auto-reorder logic turns forecasts into reorder points and alerts",
      "Exploratory analysis and model comparison documented in notebooks"
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
    repo: GH + "ML_Project-2-AI-Based-Inventory-Demand-Forecasting-Auto-Reorder-System-"
  },
  {
    title: "Academic Document Classifier",
    img: "assets/img/projects/classifier.webp",
    tag: "NLP",
    art: "docs",
    summary: "Automatically sorts academic PDFs into subject areas, so large document collections organise themselves.",
    points: [
      "PDF text extraction and an NLP cleaning pipeline",
      "TF-IDF features with a Multinomial Naive Bayes classifier",
      "Evaluated with precision, recall, F1 and a confusion matrix"
    ],
    stack: ["Python", "NLP", "TF-IDF", "Scikit-learn"],
    repo: GH + "Document_Classification"
  }
];

/* Client work: production news platforms built end-to-end for a company.
   Code is private. Set `url` to the live address to show a "Visit live site" link. */
window.CLIENT_SITES = [
  {
    title: "Stake News Today",
    img: "assets/img/projects/news-stake.webp",
    domain: "stakenewstoday.com",
    url: null,
    status: "Delivered",
    tag: "News platform · Cloudflare",
    summary: "A self-running news desk with three sections (Stake News, US Casino, Crypto Today) that publishes fresh stories every 15 minutes from 97 RSS sources, with no manual posting.",
    points: [
      "Feed engine: fetches, parses, classifies and de-duplicates stories; every story keeps a credit link to the original outlet",
      "Community desk: readers register and submit articles, editors approve them from an /admin review queue",
      "Self-serve banner advertising with booking emails, auto-expiry and click counts; full SEO (sitemaps, canonical tags, RSS, llms.txt)"
    ],
    stack: ["Cloudflare Pages Functions", "TiDB (MySQL)", "RSS", "PHP build for shared hosting", "Node tests"]
  },
  {
    title: "Dropmint",
    img: "assets/img/projects/news-dropmint.webp",
    domain: "dropmintdaily.com",
    url: null,
    status: "Delivered",
    tag: "Airdrop news · Next.js",
    summary: "An airdrop-first crypto news site (airdrops, crypto casinos, crypto, web3 gaming) that refreshes itself every 30 minutes and targets 1,500+ stories a day.",
    points: [
      "GitHub Actions opens a refresh endpoint every 30 minutes; the site also self-refreshes when news gets stale",
      "Each story becomes a short excerpt with a picture and a link to the source, sorted into four desks",
      "Accounts, reader columns, sponsor banners, contact forms and a staff control panel; SMTP email to the team"
    ],
    stack: ["Next.js 15", "React 19", "Neon Postgres", "Vercel", "GitHub Actions", "Nodemailer"]
  },
  {
    title: "BetFury News",
    img: "assets/img/projects/news-fury.webp",
    domain: "betfury news",
    url: null,
    status: "Delivered",
    tag: "Broadcast newsroom · Next.js",
    summary: "A broadcast-style newsroom with four desks (BetFury, Casino Industry, Sports Betting, Crypto & Bitcoin), fed by 284 verified RSS sources and built to publish 1,500+ stories a day.",
    points: [
      "465 feeds tested, 284 kept; quality gates drop any story without a photo or under 70 words (2,102 stories in one test day)",
      "Guest posting with editor review, a /newsroom panel, contact and ad emails routed to separate inboxes",
      "Ad packages (Spot / Run / Takeover) where the top package owns the front page; live /feed-status page for every source"
    ],
    stack: ["Next.js 15", "React 19", "Neon Postgres", "Vercel Cron", "bcrypt auth", "Nodemailer"]
  }
];

/* Automations: each has a flow (shown as an animated pipeline). */
window.AUTOMATIONS = [
  {
    title: "Bulk Personalised Mail Sender",
    img: "assets/img/projects/mail.webp",
    tag: "Email automation",
    summary: "A multi-user mail-merge platform. Each user uploads their own contact sheet, writes {variable} templates (with optional AI help) and runs their own campaigns, all sent through one admin-configured Gmail account.",
    flow: ["Upload sheet", "AI template", "Daily quota", "Random send times", "Live dashboard"],
    points: [
      "Every user picks how many emails go out each day (0–500), and each send leaves at a random time in a window, never in one burst",
      "Each email is personalised from the uploaded sheet, and no user can see another user's data",
      "Live dashboard: sent, seen, replied and not seen, plus delivery and domain-level spam data"
    ],
    stack: ["Python", "Gmail API", "LLM templates", "Scheduler", "Dashboard"],
    repo: GH + "Bulk_personlised_mail_sender"
  },
  {
    title: "AI Content Pipeline",
    img: "assets/img/projects/content.webp",
    tag: "Video automation",
    summary: "A fully automated YouTube Shorts factory that runs every day with no human input after setup.",
    flow: ["Trending idea", "AI script", "Voiceover", "Video render", "Drive backup", "YouTube upload"],
    points: [
      "Groq AI picks a trending topic in the chosen niche and writes a 60–90 second script",
      "gTTS records the voiceover; Pexels stock footage + MoviePy render the final MP4",
      "Every file is backed up to Google Drive, then published to YouTube automatically"
    ],
    stack: ["Python", "Groq API", "gTTS", "MoviePy", "Pexels API", "Google Drive API", "YouTube API"],
    repo: GH + "Project_AI_Content_Automation_Pipeline"
  },
  {
    title: "AdPulse — Campaign Upload Automation",
    img: "assets/img/projects/adpulse.webp",
    tag: "Marketing automation",
    summary: "Writes ad content with an LLM and publishes campaigns to Google, Meta and Bing Ads from one place, replacing hours of manual uploads.",
    flow: ["Campaign brief", "LLM ad copy", "Budget rules", "Google · Meta · Bing", "PDF reports"],
    points: [
      "Pluggable adapter layer: one campaign model, published to three ad platforms",
      "Scheduled sync with APScheduler; budget rules and automated PDF performance reports",
      "AI layer for anomaly detection, ROI prediction and a campaign chat assistant"
    ],
    stack: ["Python", "Flask", "MySQL", "APScheduler", "Groq API", "Ads APIs"],
    repo: GH + "AI-MARKETING-CAMPAIGN-UPLOAD-AUTOMATION"
  },
  {
    title: "Google Maps New Business Detector",
    img: "assets/img/projects/maps.webp",
    tag: "Lead intelligence · Client",
    summary: "A daily lead-generation pipeline that spots businesses newly listed on Google Maps and sends them straight to the sales team.",
    flow: ["Daily cron", "Places search", "Validate", "De-duplicate", "MySQL", "Gmail alert"],
    points: [
      "Runs every day on GitHub Actions: searches target areas through the Google Places API and ValueSERP",
      "Validation and de-duplication checks keep the MySQL dataset clean and consistent",
      "Sends an automatic Gmail alert with each day's new leads"
    ],
    stack: ["Python", "Google Places API", "ValueSERP", "MySQL", "GitHub Actions", "Gmail API"],
    repo: GH + "Google_maps_bussiness_detector"
  },
  {
    title: "Telegram Member Extraction",
    img: "assets/img/projects/telegram.webp",
    tag: "Data automation",
    summary: "Pulls member lists from Telegram groups into clean, analysis-ready CSV files in minutes instead of copying them by hand.",
    flow: ["Connect API", "Pick group", "Extract members", "Clean", "CSV export"],
    points: [
      "Connects to Telegram through its API from a Python notebook",
      "Extracts member details and cleans them into a structured table",
      "Exports to CSV, ready for CRM import or analysis"
    ],
    stack: ["Python", "Telegram API", "Pandas", "Jupyter"],
    repo: GH + "telegram_automatic_member_extraction"
  },
  {
    title: "n8n Alert Workflows",
    img: "assets/img/projects/n8n.webp",
    tag: "No-code automation",
    summary: "Event-driven n8n workflows that watch for changes and notify people automatically.",
    flow: ["Trigger", "Fetch data", "Check rules", "Notify"],
    points: [
      "Live Bitcoin price workflow: fetches the current price on a schedule and pushes updates",
      "Order-alert workflow: a new order instantly triggers a formatted email alert",
      "Built visually in n8n, easy for non-developers to adjust"
    ],
    stack: ["n8n", "Webhooks", "REST APIs", "Email"],
    repo: GH + "n8n_project-order-alert-with-mail-"
  }
];

/* Decorative SVG art per project type (no external images needed). */
window.PROJECT_ART = (function () {
  const o = "#EC6B0F", r = "#AA3604", iv = "#E2D1C7";
  const wrap = (inner) => `<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
  return {
    rag: wrap(`
      <g stroke="${r}" stroke-width=".8" fill="none" opacity=".8">
        <path d="M60 90 L120 50 L120 130 Z"/><path d="M120 50 L190 70 L190 120 L120 130"/><path d="M190 70 L250 90 L190 120"/>
      </g>
      ${[[60,90],[120,50],[120,130],[190,70],[190,120],[250,90]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===5?9:5}" fill="${i===5?o:'#0D0908'}" stroke="${o}" stroke-width="1.5"/>`).join("")}
      <circle cx="250" cy="90" r="18" fill="none" stroke="${o}" opacity=".35"/>
      <g opacity=".5"><rect x="30" y="30" width="34" height="44" rx="2" fill="none" stroke="${iv}"/><path d="M36 40h22M36 48h22M36 56h14" stroke="${iv}"/></g>`),
    eval: wrap(`
      <g font-family="Playfair Display, serif" font-style="italic" font-size="44" fill="${iv}" opacity=".85"><text x="40" y="80">अ</text><text x="40" y="140" fill="${o}">Aa</text></g>
      <g stroke="${r}" stroke-width="1">${[0,1,2,3,4].map(i=>`<line x1="140" y1="${50+i*22}" x2="290" y2="${50+i*22}"/>`).join("")}</g>
      ${[[0.9,1],[0.7,0],[0.85,1],[0.55,0],[0.95,1]].map(([w,ok],i)=>`<rect x="140" y="${44+i*22}" width="${150*w}" height="12" rx="2" fill="${ok?o:r}" opacity="${ok?.9:.6}"/>`).join("")}`),
    book: wrap(`
      <path d="M60 50 Q110 35 160 55 Q210 35 260 50 L260 140 Q210 125 160 145 Q110 125 60 140 Z" fill="none" stroke="${o}" stroke-width="1.5"/>
      <path d="M160 55 L160 145" stroke="${r}"/>
      <g stroke="${iv}" opacity=".45">${[0,1,2,3].map(i=>`<path d="M78 ${70+i*16} Q110 ${62+i*16} 145 ${72+i*16}" fill="none"/><path d="M175 ${72+i*16} Q210 ${62+i*16} 242 ${70+i*16}" fill="none"/>`).join("")}</g>
      <g fill="${o}"><circle cx="240" cy="40" r="4"/><circle cx="255" cy="28" r="2.5"/><circle cx="270" cy="44" r="3"/></g>`),
    map: wrap(`
      <g stroke="${r}" stroke-width=".7" opacity=".7">${[0,1,2,3,4,5,6].map(i=>`<line x1="${i*50}" y1="0" x2="${i*50+40}" y2="180"/><line x1="0" y1="${i*30}" x2="320" y2="${i*30+20}"/>`).join("")}</g>
      ${[[90,80],[200,60],[160,120],[250,130]].map(([x,y],i)=>`<g transform="translate(${x},${y})"><path d="M0 0 C-12 -14 -12 -30 0 -30 C12 -30 12 -14 0 0Z" fill="${i===1?o:'#1E0E09'}" stroke="${o}" stroke-width="1.5"/><circle cy="-19" r="4" fill="${i===1?'#0D0908':o}"/></g>`).join("")}
      <circle cx="200" cy="50" r="26" fill="none" stroke="${o}" opacity=".4"/>`),
    wave: wrap(`
      <path d="M0 110 ${Array.from({length:32},(_,i)=>`L${i*10+10} ${(110-Math.sin(i*.7)*18-(i>22?(i-22)*5:0)).toFixed(1)}`).join(" ")}" fill="none" stroke="${o}" stroke-width="2"/>
      <path d="M0 130 ${Array.from({length:32},(_,i)=>`L${i*10+10} ${(130-Math.cos(i*.5)*10).toFixed(1)}`).join(" ")}" fill="none" stroke="${r}" stroke-width="1.2"/>
      <g transform="translate(270,52)"><path d="M0 -16 L16 12 L-16 12 Z" fill="none" stroke="${o}" stroke-width="1.6"/><path d="M0 -6 V3 M0 7 V8" stroke="${o}" stroke-width="2"/></g>`),
    bars: wrap(`
      ${[40,58,48,76,66,92,84,108].map((h,i)=>`<rect x="${40+i*28}" y="${150-h}" width="16" height="${h}" fill="${i>5?'none':r}" stroke="${i>5?o:'none'}" stroke-dasharray="${i>5?'3 3':'0'}"/>`).join("")}
      <path d="M48 104 L76 88 L104 98 L132 70 L160 80 L188 54 L216 64 L244 38" fill="none" stroke="${o}" stroke-width="2"/>
      <circle cx="244" cy="38" r="5" fill="${o}"/><line x1="30" y1="150" x2="290" y2="150" stroke="${iv}" opacity=".4"/>`),
    docs: wrap(`
      ${[0,1,2].map(i=>`<g transform="translate(${40+i*16},${36+i*10})"><rect width="70" height="92" rx="3" fill="#1E0E09" stroke="${i===2?o:r}"/><path d="M10 18h50M10 30h50M10 42h34" stroke="${iv}" opacity=".35"/></g>`).join("")}
      <path d="M150 100 H190" stroke="${o}" stroke-width="1.5"/><path d="M184 94 L190 100 L184 106" stroke="${o}" fill="none" stroke-width="1.5"/>
      ${["Maths","Physics","Biology"].map((t,i)=>`<g transform="translate(205,${60+i*32})"><rect width="82" height="22" fill="${i===0?o:'none'}" stroke="${o}"/><text x="10" y="15" font-size="11" font-family="Inter, sans-serif" fill="${i===0?'#0D0908':iv}">${t}</text></g>`).join("")}`)
  };
})();
