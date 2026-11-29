/**
 * M Damar Pangestu - Machine Learning & AI Systems Engineer Portfolio
 * Interactive Functionality & Real-time AI Playground Simulator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Switcher (Light / Dark Mode)
  initThemeToggle();

  // 2. Interactive AI Playground
  initPlayground();

  // 3. Project Filter Tabs
  initProjectFilters();

  // 4. Architecture Deep Dive Modal
  initArchitectureModal();

  // 5. Email Copy to Clipboard
  initEmailCopy();

  // 6. Contact Form Simulation
  initContactForm();

  // 7. Mobile Navigation Toggle
  initMobileMenu();

  // 8. Fluid Motion, Scroll Reveal & Spring Pointer Physics
  initMotionSystem();
});

/* ===================================================================
   1. THEME SWITCHER
   =================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Retrieve saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // If system is dark, default to light as user requested Clean Minimalist (light) default
    root.setAttribute('data-theme', 'light');
  }

  toggleBtn.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    toggleBtn.classList.remove('theme-switching');
    void toggleBtn.offsetWidth;
    toggleBtn.classList.add('theme-switching');

    showToast(`Switched to ${newTheme === 'dark' ? 'Dark Mode' : 'Clean Light Mode'}`);
  });
}

/* ===================================================================
   2. INTERACTIVE AI INFERENCE PLAYGROUND
   =================================================================== */
function initPlayground() {
  const input = document.getElementById('playground-input');
  const runBtn = document.getElementById('btn-run-inference');
  const charCount = document.getElementById('char-count');
  const latencyBadge = document.getElementById('demo-latency-text');
  const presetBtns = document.querySelectorAll('.preset-btn');

  // Output elements
  const categoryElem = document.getElementById('res-category');
  const confPercent = document.getElementById('conf-percent');
  const confFill = document.getElementById('conf-fill');
  const sentimentPill = document.getElementById('sentiment-pill');
  const sentimentIcon = document.getElementById('sentiment-icon');
  const sentimentText = document.getElementById('sentiment-text');
  const tokenCountElem = document.getElementById('token-count');
  const throughputElem = document.getElementById('throughput-val');
  const vectorTokensElem = document.getElementById('vector-tokens');

  // Set default initial value from the first active preset
  const defaultPrompt = presetBtns[0]?.getAttribute('data-prompt') || '';
  input.value = defaultPrompt;
  updateCharCount();
  runInference(defaultPrompt);

  // Character counter
  input.addEventListener('input', () => {
    updateCharCount();
  });

  function updateCharCount() {
    charCount.textContent = `${input.value.length} karakter`;
  }

  // Preset button click handling
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const prompt = btn.getAttribute('data-prompt');
      input.value = prompt;
      updateCharCount();
      runInference(prompt);
    });
  });

  // Run Inference button
  runBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) {
      showToast('Silakan masukkan teks atau pilih salah satu preset.');
      input.focus();
      return;
    }
    runInference(text);
  });

  function runInference(text) {
    const playgroundCard = document.getElementById('playground-card');
    runBtn.classList.add('loading');
    runBtn.disabled = true;
    if (playgroundCard) playgroundCard.classList.add('is-inferencing');
    latencyBadge.textContent = 'Inferencing...';

    // Simulate real ONNX model inference latency (10ms - 22ms)
    const simulatedLatencyMs = (10 + Math.random() * 8.5).toFixed(1);

    setTimeout(() => {
      runBtn.classList.remove('loading');
      runBtn.disabled = false;
      if (playgroundCard) playgroundCard.classList.remove('is-inferencing');
      latencyBadge.textContent = `Inference: ${simulatedLatencyMs}ms (FP16)`;

      // Classify text using rule-based sentiment & intent detection
      const analysis = analyzeInput(text);

      // Smoothly animate UI updates
      categoryElem.textContent = analysis.category;
      triggerPopAnimation(categoryElem);

      confPercent.textContent = `${analysis.confidence}%`;
      confFill.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          confFill.style.width = `${analysis.confidence}%`;
        });
      });

      sentimentIcon.textContent = analysis.sentimentIcon;
      sentimentText.textContent = `${analysis.sentimentLabel} (${analysis.sentimentScore})`;
      sentimentPill.style.backgroundColor = analysis.sentimentBg;
      sentimentPill.style.color = analysis.sentimentColor;
      triggerPopAnimation(sentimentPill);

      tokenCountElem.textContent = analysis.tokens.length;
      throughputElem.textContent = `${(1200 + Math.floor(Math.random() * 380)).toLocaleString()} tok/s`;

      // Render token chips with staggered spring entrance
      vectorTokensElem.innerHTML = '';
      analysis.tokens.forEach((tok, idx) => {
        const span = document.createElement('span');
        span.className = 'v-token';
        span.style.setProperty('--token-index', Math.min(idx, 18));
        span.textContent = tok;
        span.title = `Embedding: [${(Math.random() * 0.8 - 0.4).toFixed(3)}, ${(Math.random() * 0.8 - 0.4).toFixed(3)}, ...]`;
        vectorTokensElem.appendChild(span);
      });

    }, 380); // Realistic short network/compute delay
  }

  function triggerPopAnimation(el) {
    if (!el) return;
    el.classList.remove('result-pop');
    void el.offsetWidth;
    el.classList.add('result-pop');
  }

  function analyzeInput(str) {
    const lower = str.toLowerCase();
    const words = str.match(/\b(\w+)\b/g) || ['token'];

    // Break into mock BPE tokens
    const tokens = [];
    words.forEach(w => {
      if (w.length > 5) {
        tokens.push(w.slice(0, 3));
        tokens.push('##' + w.slice(3));
      } else {
        tokens.push(w);
      }
    });

    let category = 'General Machine Learning Inquiry';
    let confidence = (94.0 + Math.random() * 5.5).toFixed(1);
    let sentimentLabel = 'Neutral Technical';
    let sentimentIcon = '📊';
    let sentimentScore = '0.50';
    let sentimentBg = 'var(--bg-surface-subtle)';
    let sentimentColor = 'var(--text-muted)';

    if (lower.includes('error') || lower.includes('oom') || lower.includes('out-of-memory') || lower.includes('bug') || lower.includes('fail')) {
      category = 'Infrastructure Anomaly & CUDA Memory Fault';
      confidence = (97.5 + Math.random() * 2.2).toFixed(1);
      sentimentLabel = 'Negative (Anomaly Detected)';
      sentimentIcon = '⚠️';
      sentimentScore = '-0.86';
      sentimentBg = 'rgba(239, 68, 68, 0.12)';
      sentimentColor = '#ef4444';
    } else if (lower.includes('latency') || lower.includes('slashed') || lower.includes('reduced') || lower.includes('optimization') || lower.includes('faster') || lower.includes('benchmark')) {
      category = 'Model Latency & Throughput Optimization';
      confidence = (98.4 + Math.random() * 1.5).toFixed(1);
      sentimentLabel = 'Strongly Positive (Optimization)';
      sentimentIcon = '⚡';
      sentimentScore = '+0.95';
      sentimentBg = 'var(--accent-emerald-light)';
      sentimentColor = 'var(--accent-emerald)';
    } else if (lower.includes('vector') || lower.includes('pinecone') || lower.includes('rag') || lower.includes('fastapi') || lower.includes('database') || lower.includes('retrieval')) {
      category = 'Retrieval-Augmented Generation Architecture';
      confidence = (96.8 + Math.random() * 2.8).toFixed(1);
      sentimentLabel = 'Inquisitive Technical Query';
      sentimentIcon = '🔍';
      sentimentScore = '+0.72';
      sentimentBg = 'var(--accent-light)';
      sentimentColor = 'var(--accent-primary)';
    }

    return {
      category,
      confidence,
      sentimentLabel,
      sentimentIcon,
      sentimentScore,
      sentimentBg,
      sentimentColor,
      tokens
    };
  }
}

/* ===================================================================
   3. PROJECT FILTER TABS
   =================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ===================================================================
   4. ARCHITECTURE DEEP DIVE MODAL
   =================================================================== */
const projectData = {
  rag: {
    category: 'LLMs, Agents & RAG',
    title: 'MindWeave: Autonomous Knowledge Graph & RAG Architecture',
    diagram: `[User Query] 
     │
     ▼
[HyDE Generator (Llama-3-8B)] ──> [Dense Query Embedding (BGE-large-en-v1.5)]
                                      │
               ┌──────────────────────┴──────────────────────┐
               ▼                                             ▼
     [Pinecone Vector Index]                      [Elasticsearch BM25]
     (Cosine Similarity d=1024)                    (Sparse Keyword Retrieval)
               │                                             │
               └──────────────────────┬──────────────────────┘
                                      ▼
                        [Reciprocal Rank Fusion (RRF)]
                                      │
                                      ▼
                          [Cohere Re-Ranker v3]
                                      │
                                      ▼ (Top-K Context)
                    [vLLM Inference Engine (PIM / Speculative)]
                                      │
                                      ▼
                           [Streaming Response Token]`,
    benchmarks: [
      { metric: 'Hallucination Rate', baseline: '14.2%', optimized: '1.1%', change: '-92.2%' },
      { metric: 'P95 Query Latency', baseline: '185ms', optimized: '14ms', change: '-92.4%' },
      { metric: 'Token Generation Throughput', baseline: '320 tok/s', optimized: '1,280 tok/s', change: '+300%' },
      { metric: 'Factual Faithfulness (RAGAS)', baseline: '0.78', optimized: '0.96', change: '+23.0%' }
    ],
    code: `# FastAPI + vLLM Async Streaming Engine
from fastapi import FastAPI
from vllm import AsyncLLMEngine, AsyncEngineArgs, SamplingParams

app = FastAPI(title="MindWeave Inference Gateway")
engine_args = AsyncEngineArgs(
    model="meta-llama/Meta-Llama-3-8B-Instruct",
    tensor_parallel_size=2,
    gpu_memory_utilization=0.92,
    quantization="fp8"
)
engine = AsyncLLMEngine.from_engine_args(engine_args)

@app.post("/v1/rag/chat")
async def stream_inference(query: str, retrieved_context: list[str]):
    prompt = build_grounded_prompt(query, retrieved_context)
    sampling_params = SamplingParams(temperature=0.2, max_tokens=1024)
    results = engine.generate(prompt, sampling_params)
    return results`
  },

  vision: {
    category: 'Computer Vision & Medical AI',
    title: 'AuraMed: Real-Time Edge Thoracic Lesion Diagnostic',
    diagram: `[DICOM Scanner Stream (1080p @ 60 FPS)]
     │
     ▼
[CUDA Memory Buffer & Preprocessing (CLAHE + Bilateral Filter)]
     │
     ▼
[Backbone: YOLOv10-X + Modified ResNeSt-101]
     │
     ├─> [Detection Head (Bounding Box & Class Probability)]
     │
     └─> [Segmentation Branch: Lightweight Dual-Attention U-Net]
               │
               ▼
[TensorRT FP16 Engine Execution on NVIDIA Jetson / Edge GPU]
               │
               ▼
[Post-Processing: Non-Maximum Suppression (NMS) in CUDA]
               │
               ▼
[Real-Time Overlay Display (<2ms Inference per Frame)]`,
    benchmarks: [
      { metric: 'Precision (Malignancy)', baseline: '92.4%', optimized: '99.4%', change: '+7.0%' },
      { metric: 'Dice Similarity Coefficient', baseline: '0.892', optimized: '0.988', change: '+10.7%' },
      { metric: 'Inference Speed', baseline: '18 FPS', optimized: '60 FPS (Real-time)', change: '+233%' },
      { metric: 'Memory Footprint (GPU VRAM)', baseline: '7.8 GB', optimized: '2.1 GB (TensorRT)', change: '-73.0%' }
    ],
    code: `// TensorRT C++ Inference Pipeline Snippet
#include "NvInfer.h"
#include <cuda_runtime_api.h>

void executeLesionInference(IExecutionContext* context, void** bindings, cudaStream_t stream) {
    // Zero-copy host to device transfer
    context->enqueueV3(stream);
    cudaStreamSynchronize(stream);
    
    // Compute Dice Segmentation Mask Overlays in parallel CUDA kernel
    launchSegmentationKernel<<<gridDim, blockDim, 0, stream>>>(bindings[1], outMask);
}`
  },

  mlops: {
    category: 'MLOps, Kubernetes & Infrastructure',
    title: 'AutoFlow: Automated Model Retraining & Concept Drift Guard',
    diagram: `[Live Ingestion Stream (1.2M events/day via Kafka)]
     │
     ▼
[Evidently AI Drift Inspector (KS-test / PSI Calculation)]
     │
     ├──> If Drift Metric > 0.15 ──> [Trigger Kubeflow Retraining Pipeline]
     │                                            │
     │                                            ▼
     │                               [Distributed PyTorch Elastic (DDP)]
     │                                            │
     │                                            ▼
     │                               [Automated MLflow Model Validation]
     │                                            │
     │                                            ▼
     │                               [Canary Deployment to Triton Server]
     │                                            │
     │                                            ▼
     │                               [10% -> 50% -> 100% Traffic Shift]
     │
     └──> If Healthy ──────────────> [Log Prometheus Metrics & Continue]`,
    benchmarks: [
      { metric: 'Retraining Trigger Latency', baseline: 'Manual (3 days)', optimized: 'Automated (<5 min)', change: '-99.8%' },
      { metric: 'Serving Availability Uptime', baseline: '99.5%', optimized: '99.98%', change: '+0.48%' },
      { metric: 'Avg Serving Latency', baseline: '45ms', optimized: '12.5ms', change: '-72.2%' },
      { metric: 'GPU Resource Cost', baseline: '$4,800/mo', optimized: '$2,150/mo', change: '-55.2%' }
    ],
    code: `# Kubeflow Pipeline Retrain Trigger Definition
from kfp import dsl

@dsl.pipeline(
    name="AutoFlow Concept Drift Retraining Pipeline",
    description="Automated continuous training upon feature distribution drift."
)
def continuous_training_pipeline(dataset_uri: str, drift_score: float):
    ingest_op = dsl.ContainerOp(
        name="Data-Ingestion",
        image="damar/mlops-ingest:v2.4",
        arguments=["--uri", dataset_uri]
    )
    train_op = dsl.ContainerOp(
        name="PyTorch-Distributed-Train",
        image="damar/pytorch-ddp:latest",
        arguments=["--batch-size", "256", "--epochs", "50"]
    ).after(ingest_op)`
  }
};

function initArchitectureModal() {
  const modal = document.getElementById('arch-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalBody = document.getElementById('modal-body');
  const archButtons = document.querySelectorAll('.btn-arch');

  archButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = projectData[projKey];
      if (!data) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;

      let benchmarkRows = data.benchmarks.map(b => `
        <tr>
          <td><strong>${b.metric}</strong></td>
          <td>${b.baseline}</td>
          <td><strong style="color: var(--accent-emerald)">${b.optimized}</strong></td>
          <td><span class="p-tag" style="color: var(--accent-primary)">${b.change}</span></td>
        </tr>
      `).join('');

      modalBody.innerHTML = `
        <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-main);">End-to-End System Architecture Flow</h4>
        <pre class="arch-flow-diagram"><code>${escapeHTML(data.diagram)}</code></pre>

        <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-main);">Production Performance Benchmarks</h4>
        <table class="benchmark-table">
          <thead>
            <tr>
              <th>Evaluation Metric</th>
              <th>Baseline</th>
              <th>Production Optimized</th>
              <th>Delta / Improvement</th>
            </tr>
          </thead>
          <tbody>
            ${benchmarkRows}
          </tbody>
        </table>

        <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--text-main);">Core Pipeline Implementation Snippet</h4>
        <pre class="code-snippet"><code>${escapeHTML(data.code)}</code></pre>
      `;

      openModal();
    });
  });

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

/* ===================================================================
   5. EMAIL COPY TO CLIPBOARD
   =================================================================== */
function initEmailCopy() {
  const copyPill = document.getElementById('email-copy-pill');
  const emailText = document.getElementById('engineer-email')?.textContent.trim() || 'muhamaddamarp@gmail.com';
  const copyBtnText = document.getElementById('copy-btn-text');

  copyPill.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        // Fallback
        const textArea = document.createElement('textarea');
        textArea.value = emailText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }

      copyBtnText.textContent = 'Copied! ✓';
      copyPill.classList.remove('is-copied');
      void copyPill.offsetWidth;
      copyPill.classList.add('is-copied');
      showToast('Email disalin ke clipboard: ' + emailText);

      setTimeout(() => {
        copyBtnText.textContent = 'Copy';
        copyPill.classList.remove('is-copied');
      }, 2500);
    } catch (err) {
      showToast('Gagal menyalin email.');
    }
  });
}

/* ===================================================================
   6. CONTACT FORM (FORMSUBMIT.CO INTEGRATION)
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('btn-submit-contact');
  const feedback = document.getElementById('form-feedback');

  if (!form || !submitBtn || !feedback) return;

  const originalBtnHtml = submitBtn.innerHTML;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button & show spinner state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span>Mengirim Pesan...</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-linecap="round"></path>
      </svg>
    `;

    feedback.className = 'form-feedback';
    feedback.textContent = '';

    const name = (document.getElementById('contact-name')?.value || '').trim();
    const email = (document.getElementById('contact-email')?.value || '').trim();
    const subjectSelect = document.getElementById('contact-subject');
    const subjectText = subjectSelect ? subjectSelect.options[subjectSelect.selectedIndex].text : 'Pertanyaan';
    const message = (document.getElementById('contact-message')?.value || '').trim();

    try {
      const response = await fetch('https://formsubmit.co/ajax/muhamaddamarp@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: subjectText,
          message: message,
          _subject: `[Portfolio M Damar Pangestu] Pesan dari ${name} (${subjectText})`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        submitBtn.innerHTML = `
          <span>Pesan Terkirim! ✓</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        `;

        feedback.className = 'form-feedback success';
        feedback.textContent = 'Terima kasih! Pesan Anda telah berhasil terkirim ke email. Saya akan merespons dalam waktu 1x24 jam.';

        form.reset();
        showToast('Pesan berhasil terkirim ke email!');
      } else if (data.message && data.message.toLowerCase().includes('activation')) {
        feedback.className = 'form-feedback warning';
        feedback.innerHTML = '⚠️ <strong>Aktivasi Diperlukan:</strong> FormSubmit telah mengirim email konfirmasi ke <strong>muhamaddamarp@gmail.com</strong>. Silakan buka Gmail Anda (cek folder Inbox atau Spam) lalu klik tombol <strong>"Activate Form"</strong>. Setelah itu coba kirim kembali!';
        showToast('Form butuh aktivasi (cek inbox email Anda)');
      } else {
        throw new Error(data.message || 'Gagal mengirim pesan.');
      }
    } catch (err) {
      console.error('Contact form error:', err);
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Maaf, terjadi kendala saat mengirim pesan. Silakan coba lagi atau kirim langsung via email ke muhamaddamarp@gmail.com.';
      showToast('Gagal mengirim pesan');
    } finally {
      submitBtn.disabled = false;
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnHtml;
      }, 4500);
    }
  });
}

/* ===================================================================
   7. MOBILE NAVIGATION TOGGLE (now handled inside initNavbarAnimations)
   =================================================================== */
function initMobileMenu() {
  // Mobile toggle & X animation is now inside initNavbarAnimations().
  // This stub kept for backwards compat; no-op.
}

/* ===================================================================
   GLOBAL TOAST UTILITY
   =================================================================== */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ===================================================================
   8. FLUID MOTION SYSTEM (SCROLL REVEAL, SCROLLSPY & SPRING PHYSICS)
   =================================================================== */
function initMotionSystem() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  initScrollProgressAndNavbar();
  initNavScrollSpy();
  initNavbarAnimations();

  if (prefersReduced) {
    const curtain = document.getElementById('intro-curtain');
    if (curtain) curtain.classList.add('is-done');
    return;
  }

  initTextSplitReveals();
  initKineticTitles();
  initIntroCurtain(() => {
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.add('nav-ready');
    window.dispatchEvent(new CustomEvent('curtain:reveal'));
    initHeroEntrance();
  });
  initInteractivePortrait();
  initScrollReveals();
  initScrollTimelineAndParallax();
  initStatsCountUp();
  initTapRipples();

  if (finePointer) {
    initSmoothWheelScroll();
    initCustomCursor();
    initSpringTiltProfileCard();
    initCardSpotlights();
    initMagneticButtons();
  } else {
    initSmoothAnchorLinks();
  }
}

function initIntroCurtain(onRevealStart) {
  const curtain = document.getElementById('intro-curtain');
  if (!curtain) {
    if (onRevealStart) onRevealStart();
    return;
  }

  // Let intro text animate in (~560ms) + brief readable hold (~540ms) = 1100ms
  setTimeout(() => {
    curtain.classList.add('is-leaving');

    // Start hero & navbar reveal as columns are midway through lifting
    setTimeout(() => {
      if (onRevealStart) onRevealStart();
    }, 380);

    // Hide curtain completely after all 5 staggered columns clear (180ms + 780ms + buffer)
    setTimeout(() => {
      curtain.classList.add('is-done');
    }, 1050);
  }, 1100);
}

function initTextSplitReveals() {
  const titles = document.querySelectorAll('.hero-title, .section-title');
  titles.forEach(title => {
    if (title.dataset.splitDone) return;
    title.dataset.splitDone = 'true';

    const words = title.textContent.trim().split(/\s+/);
    title.textContent = '';

    words.forEach((word, idx) => {
      const mask = document.createElement('span');
      mask.className = 'word-mask';

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.style.setProperty('--word-index', idx);
      inner.textContent = word;

      mask.appendChild(inner);
      title.appendChild(mask);

      if (idx < words.length - 1) {
        title.appendChild(document.createTextNode(' '));
      }
    });
  });
}

function initHeroEntrance() {
  const heroTitle = document.querySelector('.hero-title');
  const heroSequence = [
    document.querySelector('.hero-badge'),
    document.querySelector('.hero-profile-aside'),
    document.querySelector('.hero-subtitle'),
    document.querySelector('.hero-cta-group'),
    ...document.querySelectorAll('.stats-strip .stat-card')
  ].filter(Boolean);

  heroSequence.forEach((el, index) => {
    el.classList.add('hero-stagger');
    el.style.setProperty('--stagger-delay', `${index * 75}ms`);
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (heroTitle) heroTitle.classList.add('is-visible');
      heroSequence.forEach(el => el.classList.add('is-visible'));
    });
  });
}

function initNavbarAnimations() {
  const navbar = document.getElementById('navbar');
  const brandLogo = document.getElementById('brand-logo');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // ── 1. Text Scramble for [Lamor.AI] logo (on entry + hover) ──
  if (brandLogo) {
    const brandNameEl = brandLogo.querySelector('.brand-name');
    const brandExtEl = brandLogo.querySelector('.brand-ext');
    const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

    const scrambleElement = (el, finalText, durationMs = 520) => {
      if (!el) return;
      if (el._scrambleRaf) cancelAnimationFrame(el._scrambleRaf);

      const totalFrames = Math.max(12, Math.round(durationMs / 24));
      let frame = 0;

      const tick = () => {
        const progress = frame / totalFrames;
        const resolvedCount = Math.floor(progress * finalText.length);
        let html = '';

        for (let i = 0; i < finalText.length; i++) {
          if (i < resolvedCount) {
            html += finalText[i];
          } else {
            const randChar = scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
            html += `<span class="brand-scramble-glyph">${randChar}</span>`;
          }
        }

        el.innerHTML = html;
        frame++;

        if (frame <= totalFrames) {
          el._scrambleRaf = requestAnimationFrame(tick);
        } else {
          el.textContent = finalText;
          el._scrambleRaf = null;
        }
      };

      el._scrambleRaf = requestAnimationFrame(tick);
    };

    const nameFinal = brandNameEl ? brandNameEl.textContent.trim() : 'Lamor';
    const extFinal = brandExtEl ? brandExtEl.textContent.trim() : 'AI';

    const runLogoScramble = () => {
      scrambleElement(brandNameEl, nameFinal, 540);
      scrambleElement(brandExtEl, extFinal, 420);
    };

    brandLogo.addEventListener('mouseenter', runLogoScramble);

    // Trigger entry animation + initial scramble when curtain reveals (or immediately)
    const triggerEntry = () => {
      if (navbar) navbar.classList.add('nav-ready');
      setTimeout(runLogoScramble, 180);
    };

    const curtain = document.getElementById('intro-curtain');
    if (curtain) {
      window.addEventListener('curtain:reveal', triggerEntry, { once: true });
    } else {
      requestAnimationFrame(triggerEntry);
    }
  } else {
    const curtain = document.getElementById('intro-curtain');
    if (curtain) {
      window.addEventListener('curtain:reveal', () => navbar && navbar.classList.add('nav-ready'), { once: true });
    } else if (navbar) {
      requestAnimationFrame(() => navbar.classList.add('nav-ready'));
    }
  }

  // ── 2. Mobile hamburger ↔ X toggle ──
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('is-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close on nav link click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function initScrollProgressAndNavbar() {
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  let ticking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if (navbar) {
      // Shrink height & deepen glassmorphism blur when scrolled
      navbar.classList.toggle('scrolled', scrollTop > 24);
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });

  updateScrollUI();
}

function initNavScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const navLinksList = document.querySelector('.nav-links');
  if (!sections.length || !navLinks.length) return;

  let currentWormLeft = null;
  let currentWormWidth = null;
  let wormTimer = null;

  const getLinkMetrics = (link) => {
    const listRect = navLinksList.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const padX = 10; // matches horizontal padding of .nav-link
    return {
      pillLeft: linkRect.left - listRect.left,
      pillWidth: linkRect.width,
      wormLeft: linkRect.left - listRect.left + padX,
      wormWidth: Math.max(12, linkRect.width - padX * 2)
    };
  };

  // Worm underline: stretches toward target first, then snaps tail
  const moveWormTo = (link, instant = false) => {
    if (!navLinksList || !link) return;
    const { wormLeft: targetLeft, wormWidth: targetWidth } = getLinkMetrics(link);
    navLinksList.classList.add('has-worm');

    if (wormTimer) {
      clearTimeout(wormTimer);
      wormTimer = null;
    }

    if (instant || currentWormLeft === null) {
      navLinksList.style.setProperty('--worm-left', `${targetLeft}px`);
      navLinksList.style.setProperty('--worm-width', `${targetWidth}px`);
      currentWormLeft = targetLeft;
      currentWormWidth = targetWidth;
      return;
    }

    if (Math.abs(targetLeft - currentWormLeft) < 1 && Math.abs(targetWidth - currentWormWidth) < 1) {
      return;
    }

    // Phase 1: Stretch head toward target
    if (targetLeft > currentWormLeft) {
      const stretchedWidth = (targetLeft + targetWidth) - currentWormLeft;
      navLinksList.style.setProperty('--worm-left', `${currentWormLeft}px`);
      navLinksList.style.setProperty('--worm-width', `${stretchedWidth}px`);
    } else {
      const stretchedWidth = (currentWormLeft + currentWormWidth) - targetLeft;
      navLinksList.style.setProperty('--worm-left', `${targetLeft}px`);
      navLinksList.style.setProperty('--worm-width', `${stretchedWidth}px`);
    }

    // Phase 2: Snap tail to target
    wormTimer = setTimeout(() => {
      navLinksList.style.setProperty('--worm-left', `${targetLeft}px`);
      navLinksList.style.setProperty('--worm-width', `${targetWidth}px`);
      currentWormLeft = targetLeft;
      currentWormWidth = targetWidth;
      wormTimer = null;
    }, 150);
  };

  // Update both sliding pill and worm underline
  const updateActivePill = (activeLink) => {
    if (!navLinksList || !activeLink) return;
    const { pillLeft, pillWidth } = getLinkMetrics(activeLink);
    navLinksList.style.setProperty('--pill-left', `${pillLeft}px`);
    navLinksList.style.setProperty('--pill-width', `${pillWidth}px`);
    navLinksList.classList.add('has-active');
    moveWormTo(activeLink);
  };

  const setActiveLink = (id) => {
    let activeLink = null;
    navLinks.forEach(link => {
      const targetId = link.getAttribute('href')?.slice(1);
      const isActive = targetId === id;
      link.classList.toggle('active', isActive);
      if (isActive) activeLink = link;
    });
    if (activeLink) updateActivePill(activeLink);
  };

  // Worm follows hover, returns to active link on mouseleave
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveWormTo(link));
  });

  if (navLinksList) {
    navLinksList.addEventListener('mouseleave', () => {
      const active = navLinksList.querySelector('.nav-link.active');
      if (active) moveWormTo(active);
    });
  }

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, {
    rootMargin: '-35% 0px -50% 0px',
    threshold: 0
  });

  sections.forEach(sec => spyObserver.observe(sec));

  // Initial pill + worm placement on Home link before scroll triggers
  requestAnimationFrame(() => {
    const initial = navLinksList?.querySelector('.nav-link.active') || navLinks[0];
    if (initial) {
      const { pillLeft, pillWidth } = getLinkMetrics(initial);
      navLinksList.style.setProperty('--pill-left', `${pillLeft}px`);
      navLinksList.style.setProperty('--pill-width', `${pillWidth}px`);
      navLinksList.classList.add('has-active');
      moveWormTo(initial, true);
    }
  });

  // Update pill on resize
  window.addEventListener('resize', () => {
    const active = navLinksList?.querySelector('.nav-link.active');
    if (active) updateActivePill(active);
  }, { passive: true });
}

function initScrollReveals() {
  const revealTargets = [];

  const registerReveal = (el, delayMs = 0, extraClass = '') => {
    if (!el) return;
    el.classList.add('reveal');
    if (extraClass) el.classList.add(extraClass);
    el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    revealTargets.push(el);
  };

  document.querySelectorAll('.section-header, .section-header-row').forEach(el => {
    registerReveal(el, 0);
  });

  registerReveal(document.getElementById('playground-card'), 90);

  document.querySelectorAll('.project-card').forEach((card, idx) => {
    registerReveal(card, idx * 110);
  });

  document.querySelectorAll('.skill-category-card').forEach((card, idx) => {
    registerReveal(card, idx * 100);
    card.querySelectorAll('.tech-pill').forEach((pill, pIdx) => {
      pill.classList.add('stagger-pill');
      pill.style.setProperty('--pill-delay', `${160 + idx * 70 + pIdx * 45}ms`);
    });
  });

  document.querySelectorAll('.timeline-item').forEach((item, idx) => {
    registerReveal(item, idx * 110, 'reveal-slide-left');
  });

  registerReveal(document.querySelector('.contact-card'), 60);

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -45px 0px'
  });

  revealTargets.forEach(el => revealObserver.observe(el));
}

function initSpringTiltProfileCard() {
  const card = document.querySelector('.interactive-portrait-wrap') || document.querySelector('.profile-card');
  if (!card) return;

  let targetRx = 0;
  let targetRy = 0;
  let targetScale = 1;
  let currentRx = 0;
  let currentRy = 0;
  let currentScale = 1;
  let rafId = null;

  const animate = () => {
    const ease = 0.12;
    currentRx += (targetRx - currentRx) * ease;
    currentRy += (targetRy - currentRy) * ease;
    currentScale += (targetScale - currentScale) * ease;

    card.style.transform = `perspective(900px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg) scale3d(${currentScale.toFixed(4)}, ${currentScale.toFixed(4)}, 1)`;

    const settled =
      Math.abs(targetRx - currentRx) < 0.01 &&
      Math.abs(targetRy - currentRy) < 0.01 &&
      Math.abs(targetScale - currentScale) < 0.0005;

    if (!settled) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
      if (targetScale === 1) {
        card.style.transform = '';
      }
    }
  };

  const kick = () => {
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    targetRy = (px - 0.5) * 9;
    targetRx = (0.5 - py) * 9;
    targetScale = 1.015;
    kick();
  });

  card.addEventListener('mouseleave', () => {
    targetRx = 0;
    targetRy = 0;
    targetScale = 1;
    kick();
  });
}

function initCardSpotlights() {
  const cards = document.querySelectorAll('.project-card, .skill-category-card, .timeline-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  });
}

function initScrollTimelineAndParallax() {
  const timeline = document.querySelector('.timeline');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const orb1 = document.querySelector('.ambient-orb-1');
  const orb2 = document.querySelector('.ambient-orb-2');
  let ticking = false;

  const updateScrollEffects = () => {
    const vh = window.innerHeight;
    const scrollY = window.scrollY || document.documentElement.scrollTop;

    // 1. Subtle parallax on hero ambient orbs
    if (scrollY < vh * 1.2) {
      if (orb1) orb1.style.marginTop = `${(scrollY * 0.08).toFixed(1)}px`;
      if (orb2) orb2.style.marginTop = `${(-scrollY * 0.06).toFixed(1)}px`;
    }

    // 2. Scroll-linked timeline drawing progress & marker activation
    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = vh * 0.65;
      const progress = Math.min(Math.max((triggerY - rect.top) / Math.max(rect.height, 1), 0), 1);
      timeline.style.setProperty('--timeline-progress', progress.toFixed(3));

      timelineItems.forEach(item => {
        const itemRect = item.getBoundingClientRect();
        item.classList.toggle('is-active-marker', itemRect.top <= triggerY);
      });
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });

  updateScrollEffects();
}

function initStatsCountUp() {
  const statsStrip = document.querySelector('.stats-strip');
  if (!statsStrip) return;

  const statValues = statsStrip.querySelectorAll('.stat-value');
  const animateValue = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(.*?)(\d+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr, 10);
    if (target <= 0) return;

    const duration = 850;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statValues.forEach(animateValue);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(statsStrip);
}

function initTapRipples() {
  const rippleSelectors = [
    '.btn',
    '.preset-btn',
    '.social-chip',
    '.hero-icon-link',
    '.email-copy-pill',
    '.theme-toggle-btn',
    '.copy-btn'
  ].join(', ');

  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest(rippleSelectors);
    if (!target || target.disabled) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

    const ripple = document.createElement('span');
    ripple.className = 'tap-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    setTimeout(() => ripple.remove(), 700);
  });
}

/* Lenis-style Inertial Smooth Wheel Scroll & Anchor Glide */
let smoothScrollToTarget = null;

function initSmoothWheelScroll() {
  document.documentElement.classList.add('has-smooth-scroll');

  let currentY = window.scrollY || 0;
  let targetY = currentY;
  let rafId = null;
  let isProgrammatic = false;

  const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  const hasScrollableAncestor = (el, deltaY) => {
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
        const atTop = node.scrollTop <= 0;
        const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
        if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
          return true;
        }
      }
      node = node.parentElement;
    }
    return false;
  };

  const step = () => {
    currentY += (targetY - currentY) * 0.11;
    isProgrammatic = true;
    window.scrollTo(0, currentY);
    requestAnimationFrame(() => { isProgrammatic = false; });

    if (Math.abs(targetY - currentY) > 0.35) {
      rafId = requestAnimationFrame(step);
    } else {
      currentY = targetY;
      window.scrollTo(0, targetY);
      rafId = null;
    }
  };

  const kick = () => {
    if (!rafId) rafId = requestAnimationFrame(step);
  };

  smoothScrollToTarget = (y) => {
    currentY = window.scrollY || 0;
    targetY = clamp(y, 0, getMaxScroll());
    kick();
  };

  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || document.body.style.overflow === 'hidden') return;
    if (hasScrollableAncestor(e.target, e.deltaY)) return;

    e.preventDefault();
    if (!rafId) currentY = window.scrollY || 0;
    targetY = clamp(targetY + e.deltaY * 0.95, 0, getMaxScroll());
    kick();
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (!isProgrammatic && !rafId) {
      currentY = window.scrollY || 0;
      targetY = currentY;
    }
  }, { passive: true });

  initSmoothAnchorLinks();
}

function initSmoothAnchorLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href')?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 68;
      const y = target.getBoundingClientRect().top + (window.scrollY || 0) - navbarHeight + 2;

      if (smoothScrollToTarget) {
        smoothScrollToTarget(y);
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      history.replaceState(null, '', `#${id}`);
    });
  });
}

function initCustomCursor() {
  const follower = document.getElementById('cursor-follower');
  if (!follower) return;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;
  let rafId = null;
  let isVisible = false;

  const interactiveSelector = 'a, button, .preset-btn, .email-copy-pill, .tech-pill, .p-tag, .v-token, .marquee-item, input, textarea, select';
  const cardSelector = '.project-card, .profile-card, .skill-category-card, .timeline-card';

  const render = () => {
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    follower.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

    if (Math.abs(mouseX - curX) > 0.2 || Math.abs(mouseY - curY) > 0.2) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      follower.classList.remove('is-active');
      isVisible = false;
      return;
    }

    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      curX = mouseX;
      curY = mouseY;
      follower.classList.add('is-active');
      isVisible = true;
    }

    const isInteractive = Boolean(e.target.closest(interactiveSelector));
    const isCard = !isInteractive && Boolean(e.target.closest(cardSelector));

    follower.classList.toggle('is-hover-interactive', isInteractive);
    follower.classList.toggle('is-hover-card', isCard);

    if (!rafId) rafId = requestAnimationFrame(render);
  }, { passive: true });

  document.addEventListener('pointerdown', () => follower.classList.add('is-pressed'));
  document.addEventListener('pointerup', () => follower.classList.remove('is-pressed'));
  document.addEventListener('mouseleave', () => {
    follower.classList.remove('is-active');
    isVisible = false;
  });
}

function initInteractivePortrait() {
  const wrap = document.getElementById('interactive-portrait-wrap');
  const canvas = document.getElementById('portrait-canvas');
  const img = document.getElementById('profile-avatar-img');
  const modeBtn = document.getElementById('btn-portrait-mode');
  const modeLabel = document.getElementById('portrait-mode-label');
  if (!wrap || !canvas || !img) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    wrap.classList.add('is-fallback');
    return;
  }

  // Toggle between Dot-Matrix Interactive mode & Original Photo mode
  if (modeBtn && modeLabel) {
    modeBtn.addEventListener('click', () => {
      const isPhoto = wrap.classList.toggle('is-photo-mode');
      modeBtn.classList.toggle('active', !isPhoto);
      modeLabel.textContent = isPhoto ? 'Original Photo' : 'Dot-Matrix Mode';
    });
  }

  const LOGICAL_W = 460;
  const LOGICAL_H = 520;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = LOGICAL_W * dpr;
  canvas.height = LOGICAL_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  let particles = [];
  let shockwaves = [];
  let rafId = null;
  const pointer = { x: -999, y: -999, active: false };

  const getAccentRgb = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return isDark ? [56, 189, 248] : [2, 132, 199];
  };

  const buildParticles = () => {
    const offscreen = document.createElement('canvas');
    offscreen.width = LOGICAL_W;
    offscreen.height = LOGICAL_H;
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!offCtx) return false;

    const nw = img.naturalWidth || LOGICAL_W;
    const nh = img.naturalHeight || LOGICAL_H;
    // Fit the image inside the logical canvas (preserve aspect ratio)
    const scale = Math.min(LOGICAL_W / nw, LOGICAL_H / nh);
    const drawW = nw * scale;
    const drawH = nh * scale;
    const drawX = (LOGICAL_W - drawW) / 2;
    const drawY = 0;

    offCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    offCtx.drawImage(img, drawX, drawY, drawW, drawH);

    let pixelData;
    try {
      pixelData = offCtx.getImageData(0, 0, LOGICAL_W, LOGICAL_H).data;
    } catch (err) {
      wrap.classList.add('is-fallback');
      if (modeBtn) modeBtn.style.display = 'none';
      return false;
    }

    particles = [];
    const step = 5;
    const fadeStartY = LOGICAL_H * 0.78;

    for (let y = step / 2; y < LOGICAL_H; y += step) {
      for (let x = step / 2; x < LOGICAL_W; x += step) {
        const idx = (Math.floor(y) * LOGICAL_W + Math.floor(x)) * 4;
        const r = pixelData[idx];
        const g = pixelData[idx + 1];
        const b = pixelData[idx + 2];
        const a = pixelData[idx + 3];

        // Skip fully transparent pixels (cutout background)
        if (a < 40) continue;
        // Skip near-white areas that are likely bg bleed from JPEG compression
        if (r > 230 && g > 230 && b > 230 && a > 200) continue;

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const bottomFade = y > fadeStartY ? Math.max(0, 1 - (y - fadeStartY) / (LOGICAL_H - fadeStartY)) : 1;
        const baseSize = 1.4 + (1 - lum / 255) * 1.05;

        particles.push({
          ox: x,
          oy: y,
          x: x + (Math.random() - 0.5) * 36,
          y: y + (Math.random() - 0.5) * 36,
          vx: 0,
          vy: 0,
          r,
          g,
          b,
          alpha: 0.92 * bottomFade,
          baseSize,
          phase: (x + y) * 0.03
        });
      }
    }

    return particles.length > 0;
  };

  const renderFrame = (time) => {
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
    const [ar, ag, ab] = getAccentRgb();
    const isPhotoMode = wrap.classList.contains('is-photo-mode');

    if (!isPhotoMode) {
      // Advance expanding click shockwaves
      shockwaves = shockwaves.filter(w => {
        w.radius += 7.5;
        w.strength *= 0.94;
        return w.radius < w.maxRadius && w.strength > 0.25;
      });

      const repelRadius = 78;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const breathX = Math.sin(time * 0.0018 + p.phase) * 0.55;
        const breathY = Math.cos(time * 0.0016 + p.phase) * 0.55;
        const homeX = p.ox + breathX;
        const homeY = p.oy + breathY;

        let energy = 0;

        // Cursor repulsion + gentle vortex swirl
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 0.001) {
            const force = 1 - dist / repelRadius;
            const push = force * force * 9.2;
            const swirl = force * 2.2;
            p.vx += (dx / dist) * push - (dy / dist) * swirl;
            p.vy += (dy / dist) * push + (dx / dist) * swirl;
            energy = Math.max(energy, force);
          }
        }

        // Click/tap shockwave ring
        for (let wIdx = 0; wIdx < shockwaves.length; wIdx++) {
          const w = shockwaves[wIdx];
          const wdx = p.x - w.x;
          const wdy = p.y - w.y;
          const wDist = Math.hypot(wdx, wdy);
          const ringDiff = Math.abs(wDist - w.radius);
          if (ringDiff < 24 && wDist > 0.001) {
            const waveForce = (1 - ringDiff / 24) * w.strength * 0.45;
            p.vx += (wdx / wDist) * waveForce;
            p.vy += (wdy / wDist) * waveForce;
            energy = Math.max(energy, Math.min(1, waveForce * 0.22));
          }
        }

        // Spring back to portrait home position
        p.vx += (homeX - p.x) * 0.088;
        p.vy += (homeY - p.y) * 0.088;
        p.vx *= 0.81;
        p.vy *= 0.81;
        p.x += p.vx;
        p.y += p.vy;

        const speedBoost = Math.min(1, Math.hypot(p.vx, p.vy) * 0.14);
        const mix = Math.min(1, energy * 0.75 + speedBoost * 0.5);

        const cr = Math.round(p.r + (ar - p.r) * mix);
        const cg = Math.round(p.g + (ag - p.g) * mix);
        const cb = Math.round(p.b + (ab - p.b) * mix);
        const radius = p.baseSize + mix * 0.9;

        ctx.fillStyle = `rgba(${cr},${cg},${cb},${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  const startPortrait = () => {
    if (buildParticles()) {
      if (!rafId) rafId = requestAnimationFrame(renderFrame);
    }
  };

  const updatePointerPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_W / rect.width;
    const scaleY = LOGICAL_H / rect.height;
    pointer.x = (e.clientX - rect.left) * scaleX;
    pointer.y = (e.clientY - rect.top) * scaleY;
    pointer.active = true;
  };

  wrap.addEventListener('pointermove', updatePointerPos, { passive: true });
  wrap.addEventListener('pointerleave', () => {
    pointer.active = false;
  });
  wrap.addEventListener('pointerdown', (e) => {
    updatePointerPos(e);
    shockwaves.push({
      x: pointer.x,
      y: pointer.y,
      radius: 4,
      maxRadius: 240,
      strength: 14
    });
  });

  if (img.complete && img.naturalWidth > 0) {
    startPortrait();
  } else {
    img.addEventListener('load', startPortrait, { once: true });
    img.addEventListener('error', () => wrap.classList.add('is-fallback'), { once: true });
  }
}

function initKineticTitles() {
  const targets = document.querySelectorAll('[data-kinetic-text]');
  if (!targets.length) return;

  targets.forEach(el => {
    if (el.dataset.kineticInit) return;
    el.dataset.kineticInit = 'true';

    // Build .kinetic-char spans — works with or without word-mask split
    const wordInners = el.querySelectorAll('.word-inner');
    if (wordInners.length) {
      wordInners.forEach(inner => {
        const text = inner.textContent;
        inner.textContent = '';
        for (const ch of text) {
          const span = document.createElement('span');
          span.className = 'kinetic-char';
          span.textContent = ch;
          inner.appendChild(span);
        }
      });
    } else {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((word, wIdx) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'kinetic-word';
        wordSpan.style.display = 'inline-block';
        for (const ch of word) {
          const span = document.createElement('span');
          span.className = 'kinetic-char';
          span.textContent = ch;
          wordSpan.appendChild(span);
        }
        el.appendChild(wordSpan);
        if (wIdx < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
    }

    const chars = Array.from(el.querySelectorAll('.kinetic-char')).map(node => ({
      node,
      tx: 0, ty: 0, ts: 1, tr: 0,
      cx: 0, cy: 0, cs: 1, cr: 0,
      pulse: 0
    }));

    let rafId = null;
    let hovering = false;

    const animate = () => {
      let moving = false;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        c.pulse *= 0.86;
        const tY = c.ty - c.pulse * 15;
        const tS = c.ts + c.pulse * 0.22;
        c.cx += (c.tx - c.cx) * 0.18;
        c.cy += (tY - c.cy) * 0.18;
        c.cs += (tS - c.cs) * 0.18;
        c.cr += (c.tr - c.cr) * 0.18;
        if (
          Math.abs(c.tx - c.cx) > 0.03 || Math.abs(tY - c.cy) > 0.03 ||
          Math.abs(tS - c.cs) > 0.002 || Math.abs(c.tr - c.cr) > 0.03 ||
          c.pulse > 0.01
        ) moving = true;
        c.node.style.transform = `translate3d(${c.cx.toFixed(2)}px,${c.cy.toFixed(2)}px,0) scale(${c.cs.toFixed(3)}) rotate(${c.cr.toFixed(2)}deg)`;
      }
      if (hovering || moving) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
        chars.forEach(c => { c.node.style.transform = ''; });
      }
    };

    const ensureLoop = () => { if (!rafId) rafId = requestAnimationFrame(animate); };

    el.addEventListener('pointermove', e => {
      hovering = true;
      const repelR = 160;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        const rect = c.node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < repelR) {
          const str = 1 - dist / repelR;
          const eased = str * str;
          c.tx = (dx / (dist || 1)) * eased * 11;
          c.ty = -eased * 22;
          c.ts = 1 + eased * 0.38;
          c.tr = Math.max(-18, Math.min(18, (dx / repelR) * eased * 20));
          c.node.classList.toggle('is-active-glyph', str > 0.2);
          c.node.classList.toggle('is-peak-glyph', str > 0.6);
        } else {
          c.tx = 0; c.ty = 0; c.ts = 1; c.tr = 0;
          c.node.classList.remove('is-active-glyph', 'is-peak-glyph');
        }
      }
      ensureLoop();
    }, { passive: true });

    el.addEventListener('pointerleave', () => {
      hovering = false;
      chars.forEach(c => {
        c.tx = 0; c.ty = 0; c.ts = 1; c.tr = 0;
        c.node.classList.remove('is-active-glyph', 'is-peak-glyph');
      });
      ensureLoop();
    });

    el.addEventListener('click', e => {
      chars.forEach((c, idx) => {
        const rect = c.node.getBoundingClientRect();
        const dist = Math.abs((rect.left + rect.width / 2) - e.clientX);
        setTimeout(() => {
          c.pulse = 1;
          c.node.classList.add('is-active-glyph');
          setTimeout(() => { if (!hovering) c.node.classList.remove('is-active-glyph', 'is-peak-glyph'); }, 300);
          ensureLoop();
        }, Math.min(300, dist * 0.42 + idx * 7));
      });
    });
  });
}

function initMagneticButtons() {
  const buttons = document.querySelectorAll('.hero-cta-group .btn');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transitionDuration = '0.12s';
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transitionDuration = '';
      btn.style.transform = '';
    });
  });
}
