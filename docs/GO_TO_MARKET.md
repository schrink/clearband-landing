# ClearBand AI — Go-To-Market Plan

> Real-time AI noise reduction and radio intelligence for Amateur Radio operators.
> Version 2.0 — July 2026 (revised: RFWhisper competitive response)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Overview](#2-product-overview)
3. [Market Analysis](#3-market-analysis)
4. [Competitive Landscape](#4-competitive-landscape)
5. [Unique Value Proposition](#5-unique-value-proposition)
6. [Validation Plan](#6-validation-plan-before-spending-money)
7. [Pricing Strategy](#7-pricing-strategy)
8. [Go-To-Market Roadmap](#8-go-to-market-roadmap)
9. [Marketing Channels](#9-marketing-channels)
10. [Revenue Projections](#10-revenue-projections)
11. [Risk Assessment](#11-risk-assessment)
12. [Action Checklist](#12-action-checklist)

---

## 1. Executive Summary

ClearBand AI is a cross-platform desktop application that combines AI noise reduction (RNNoise + DeepFilterNet) with an intelligence layer (offline speech transcription, callsign recognition, auto-logging) to convert noisy radio audio into structured, logged QSOs. It runs **entirely offline**, works on **Windows, macOS, and Linux**, and wraps the full pipeline into a polished desktop app — no CLI, no DIY assembly.

The amateur radio market has ~1.75–3 million operators worldwide (739K in the US alone). Every SSB/CW operator struggles with noise. The competitive landscape now includes **RFWhisper** (open-source GPLv3, DeepFilterNet3 + RNNoise, offline, cross-platform), RMnoise (internet-dependent, Windows only), and hardware DSP units (bhi, Timewave). ClearBand differentiates on **integration** — not just noise reduction, but a complete cockpit that listens, understands, and logs.

**Goal**: Launch commercially by August 2026 with a free Core tier to block RFWhisper adoption, and monetise through the Pro Bundle ($49) for AI intelligence plugins.

---

## 2. Product Overview

### What It Does
Takes noisy radio audio in -> processes it through an AI-powered DSP pipeline -> outputs clean audio out. Then: transcribes what was said, extracts callsigns, looks up station info, logs the QSO. All offline, all in one app.

### Key Features

#### Core DSP Pipeline (FREE — blocks RFWhisper)
| Feature | Status |
|---------|--------|
| RNNoise (fast, low CPU) | Complete |
| DeepFilterNet (higher quality, fine-tuned on HF data) | Complete |
| Full DSP chain (EQ, WDRC, AGC, notch filter, comfort noise) | Complete |
| Audio device selection (input/output) | Complete |
| Real-time spectrum visualization | Complete |
| Cross-platform (Win/Mac/Linux) | Complete |
| Auto-updater | Complete |
| Trial support | Complete |

#### AI Intelligence Layer (Pro Bundle $49)
| Feature | Status |
|---------|--------|
| Offline speech transcription (Whisper) | Complete |
| Callsign extraction from live audio | Complete |
| Offline DXCC callsign resolution | Complete |
| Auto-logbook with ADIF export | Complete |
| Station info overlay | Complete |

### Tech Stack
- **Shell**: Tauri 2 (Rust backend)
- **Frontend**: React 18, TypeScript, TailwindCSS
- **Audio**: cpal (Rust), biquad filters, WDRC, limiter, noise gate
- **AI Models**: RNNoise (nnnoiseless) + DeepFilterNet (ONNX/tract)
- **Transcription**: Whisper.cpp (offline, local)

---

## 3. Market Analysis

### Market Size

| Metric | Value |
|--------|-------|
| Licensed amateur radio operators worldwide | ~1.75–3 million |
| US operators (FCC database) | 738,668 |
| Japan | 381,899 |
| China | ~240,000 |
| UK | ~86,000 |
| Canada | ~70,000 |
| AI audio noise reduction market CAGR | 18.2% through 2028 |
| Total audio noise reduction market | $1.33B (2025) -> $1.78B (2034) |

### Addressable Market Calculation

```
Total operators worldwide:                    ~2,000,000
Active SSB/CW operators (est. 40%):              800,000
Tech-savvy enough for software (est. 60%):        480,000
Willing to pay for noise reduction (est. 10%):     48,000
Realistic capture in year 1-2 (est. 2-5%):    960 - 2,400

At $49/Pro Bundle = $47,000 - $117,600 year 1 potential
```

### Market Characteristics
- **High disposable income**: Ham operators routinely spend $1,000-$10,000+ on equipment
- **Price-sensitive for software**: Expectation of free/open-source tools is common
- **Strong word-of-mouth**: Tight-knit community, recommendations carry weight
- **Aging demographic**: Skews 50+, many retirees with budget for hobbies
- **Growing digital adoption**: More operators using SDRs and computer-assisted modes

---

## 4. Competitive Landscape

### Direct Competitors

| Product | Price | Tier | Pros | Cons |
|---------|-------|------|------|------|
| **RFWhisper** | Free (GPLv3) | **Tier 1** | Open-source, offline, cross-platform, DeepFilterNet3 + RNNoise, active development | CLI/no UI focus, DIY assembly, no intelligence layer, GPL may scare commercial users |
| **RMnoise** | Free/Unknown | Tier 2 | Trained on ham radio signals, good quality | Requires internet, Windows only, cloud-dependent |
| **NVIDIA RTX Voice** | Free (with GPU) | Tier 3 | Zero cost if you have NVIDIA GPU | Poor on weak radio signals, requires specific hardware |
| **Krisp** | $8/mo | Tier 3 | Polished product, good marketing | Generic noise reduction, not designed for radio |
| **RNNoise (DIY)** | Free | Tier 3 | Open source | Requires technical setup, no UI, no radio-specific DSP |
| **DeepFilterNet (DIY)** | Free | Tier 3 | Open source, higher quality | Complex setup, CLI only, no radio integration |

### RFWhisper: Detailed Threat Assessment

RFWhisper is the most significant competitive threat to ClearBand:

| Vector | RFWhisper | ClearBand Advantage |
|--------|-----------|---------------------|
| **License** | GPLv3 (viral, scares commercial users) | Proprietary + Free Core (no GPL compliance burden) |
| **AI Engine** | DeepFilterNet3 + RNNoise (same core tech) | Same core + fine-tuned on HF dataset |
| **UI/UX** | CLI / basic | Polished Tauri desktop app, plugin system |
| **Intelligence** | Noise only | Whisper transcription, callsign extraction, auto-logging, DXCC |
| **Distribution** | GitHub (self-build) | One-click download, auto-updater |
| **Support** | Community (Discord/Issues) | Email support, FAQ, documentation |
| **Monetisation** | Donations | Free Core + Pro Bundle |

**Strategic response**: Since RFWhisper uses the same base models (DeepFilterNet, RNNoise), ClearBand cannot compete on noise reduction quality alone. The moat is the **intelligence layer** — the fact that ClearBand not only cleans audio but also transcribes, identifies callsigns, and logs QSOs, all in one polished app.

### Indirect Competitors
- Hardware DSP filters (bhi, Timewave) — $150-$400, physical devices
- Built-in radio noise reduction (DNR) — low quality, already in most radios
- SDR software built-in NR (SDR#, HDSDR) — basic, tied to specific SDR

### Competitive Matrix

| Feature | ClearBand AI | RFWhisper | RMnoise | NVIDIA RTX | Hardware DSP |
|---------|:---:|:---:|:---:|:---:|:---:|
| Offline operation | yes | yes | no | yes | yes |
| Cross-platform | yes | yes | no | no | yes |
| AI-powered | yes | yes | yes | yes | no |
| Multiple AI models | yes | yes | no | no | no |
| Full DSP pipeline | yes | partial | no | no | partial |
| No special hardware | yes | yes | yes | no | no |
| Offline transcription | yes | no | no | no | no |
| Callsign recognition | yes | no | no | no | no |
| Auto-logging | yes | no | no | no | no |
| Polished GUI | yes | no | yes | yes | yes |
| One-click install | yes | no | yes | yes | yes |
| Radio-specific design | yes | yes | yes | no | yes |

---

## 5. Unique Value Proposition

### The Core Insight

Noise reduction alone is now a commodity. RFWhisper offers the same AI models for free. RMnoise offers a polished but Windows-only version. Hardware DSP units offer physical solutions. **ClearBand's only defensible advantage is integration.**

### One-liner

> **"Listen. Understand. Log. The only AI cockpit that turns noisy radio audio into structured QSOs."**

### Key Differentiators (ranked by importance)

1. **Listen. Understand. Log.** — Not just noise reduction. ClearBand transcribes what was said, extracts callsigns, looks up the station, and logs the QSO. In one app. Offline.

2. **Offline Intelligence** — Whisper transcription, callsign recognition, and DXCC resolution all run locally. No cloud dependency for any feature.

3. **Polished Desktop Experience** — One-click install, auto-updater, plugin architecture, visual feedback. Not a CLI tool, not a DIY assembly. Just works.

4. **DSP + AI + Logging** — The only product that chains pre-processing (ANF, spectral subtraction) -> AI noise reduction -> speech transcription -> callsign extraction -> QSO logging in one pipeline.

5. **Privacy** — Audio is processed locally. Nothing is sent to any server. Ever.

### Positioning Statement

*For amateur radio operators who want more than just noise reduction, ClearBand AI is the only desktop application that integrates AI-powered noise reduction with real-time transcription, callsign recognition, and automatic QSO logging — entirely offline, on any operating system, in one polished app. Unlike RFWhisper (DIY/open-source), RMnoise (Windows+internet), or hardware DSP units (noise only), ClearBand gives you a complete radio intelligence cockpit.*

### The "Listen. Understand. Log." Framework

```
NOISY AUDIO IN
    |
    v
LISTEN  -- AI noise reduction (Core DSP pipeline)
    |       RNNoise / DeepFilterNet / ANF / spectral subtraction
    |       Output: clean audio
    v
UNDERSTAND -- Intelligence layer (Pro Bundle)
    |       Whisper transcription -> callsign extraction -> QRZ lookup
    |       Output: "Who is talking, what are they saying"
    v
LOG     -- Auto-logging (Pro Bundle)
    |       ADIF export -> LoTW / eQSL / QRZ
    |       Output: Complete QSO record
    v
STRUCTURED QSO
```

---

## 6. Validation Plan (Before Spending Money)

### Phase 1: Community Validation (Week 1-2, Cost: $0)

**Goal**: Confirm that people actually want this and would pay for it.

#### Step 1: Create a Demo Video
- Record a 3-minute screen capture showing:
  - Noisy SSB signal -> enable ClearBand -> clean signal
  - Then: Whisper transcription appearing in real time
  - Then: callsign being extracted and logged automatically
  - **Show the full "Listen. Understand. Log." chain**
- Use a real DX contact or a recorded IQ file with weak signals
- Post to YouTube (unlisted initially)

#### Step 2: Post on Ham Radio Communities
Post the demo video with a brief description to these communities:
- **Reddit**: r/amateurradio, r/HamRadio, r/RTLSDR
- **QRZ.com Forums**: General Discussion, Equipment Reviews
- **eHam.net**: Reviews section
- **Groups.io**: relevant ham radio groups
- **Facebook Groups**: Amateur Radio, Ham Radio Operators

**What to measure**:
- Comments and engagement (positive/negative ratio)
- "Where can I download this?" type comments
- Direct messages asking for access
- Upvotes/likes count

#### Step 3: Landing Page already live
clearbandai.app is live with waitlist. Validation now focuses on video + community response.

**Validation threshold**:
- Proceed if: 100+ email signups in 2 weeks, or 50+ positive comments across communities
- Pivot/adjust if: 30-99 signups, mixed reception
- Reconsider if: <30 signups, mostly negative feedback

### Phase 2: Beta Testing (Week 3-6, Cost: $0-50)

**Goal**: Get real users testing the product and giving feedback.

#### Step 4: Recruit Beta Testers
- Pick 20-30 people from email signups or community commenters
- Give them free Pro Bundle license keys
- Create a private Discord server or Groups.io group for feedback

#### Step 5: Structured Feedback Collection
Ask beta testers specific questions:
1. What radio + audio setup are you using?
2. Does ClearBand improve your received audio? Rate 1-10.
3. Which AI model do you prefer (RNNoise vs DeepFilterNet)?
4. How well does the transcription + callsign extraction work?
5. What's missing? What would make you pay for this?
6. Would you pay $49 for the Pro Bundle? $39? $29?
7. Would you recommend this to a friend?

**Validation threshold**:
- Proceed to launch if: Average score 7+/10, 60%+ would pay $39+
- Improve first if: Score 5-7, mixed payment willingness
- Major pivot needed if: Score <5, nobody would pay

### Phase 3: Pre-launch Validation (Week 7-8, Cost: $0-100)

#### Step 6: Influencer Seeding
- Identify 5-10 ham radio YouTubers (see Marketing Channels section)
- Email them: offer free Pro Bundle license + personalized support
- Ask them to do an honest review (not paid, just free license)

#### Step 7: Pre-sale Test
- Offer early-bird pricing ($19 founding price) to waitlist
- Set a target: 20 pre-sales = green light for full launch
- Use LemonSqueezy for checkout

**Validation threshold**:
- Full launch if: 20+ pre-sales
- Soft launch if: 10-19 pre-sales
- Not ready if: <10 pre-sales

---

## 7. Pricing Strategy

### Strategic Context: RFWhisper is free (GPLv3)

ClearBand cannot compete on price for noise reduction alone. The Core DSP pipeline must be free to remove any incentive for users to choose RFWhisper. Revenue comes from the intelligence layer that RFWhisper does not have.

### Recommended: Free Core + Pro Bundle

| Tier | Price | Includes | Strategic Purpose |
|------|-------|----------|-------------------|
| **Core (Free)** | $0 | RNNoise, DeepFilterNet, full DSP pipeline (ANF, spectral subtraction, voice EQ, WDRC), spectrum visualization, auto-updater | Block RFWhisper adoption. Give users a reason to install ClearBand. |
| **Pro Bundle** | $49 one-time | Core + Whisper offline transcription, callsign extraction, offline DXCC resolution, auto-logbook (ADIF export), station info overlay | Revenue. The intelligence layer RFWhisper does not have. |
| **Maintenance (optional)** | $19/year | Major version upgrades (v2, v3...), priority support | Recurring revenue. |

### Why This Model

- **Core is free** to create an installed base and block RFWhisper. Once users have ClearBand installed, upgrading to Pro is frictionless.
- **$49 is impulse-buy territory** for someone who spent $2,000 on a radio and already has ClearBand installed.
- **The intelligence layer is the moat.** RFWhisper can match noise quality, but not transcription + callsign extraction + auto-logging in one polished app.
- **Maintenance creates recurring revenue** without feeling like a subscription.

### Alternative Models Considered

| Model | Pros | Cons | Verdict |
|-------|------|------|---------|
| Subscription ($5/mo) | Recurring revenue | Community resistance, churn | Bad fit |
| All-paid ($49, no free tier) | Simple | RFWhisper is free -> lost adoption | Not viable with RFWhisper |
| Free Core + Pro ($49) | Installed base, blocks competition | Lower per-user revenue | Primary |
| Free Core + subscription Pro ($3/mo) | Recurring revenue | More friction than one-time | Viable alternative |

### License Key Infrastructure
Already built into the application:
- License activation, validation, deactivation
- Trial support (14 days of Pro features for free)
- Offline license check capability

### Payment Processor
**LemonSqueezy** (chosen, awaiting KYC):
- Handle license key generation and delivery
- Built-in VAT/tax handling for international sales
- 5% + $0.50 per transaction
- Discount code FOUNDING19 ($19.99 for early adopters)

---

## 8. Go-To-Market Roadmap

### Month 1: Validate

| Week | Action | Success Metric |
|------|--------|----------------|
| 1 | Record demo video (before/after + transcription demo) | Video uploaded |
| 1 | Landing page live (done) | Already live |
| 2 | Post demo to Reddit, QRZ, eHam, Facebook | 100+ email signups |
| 2 | Gauge community reaction, respond to comments | Positive sentiment >70% |

### Month 2: Beta

| Week | Action | Success Metric |
|------|--------|----------------|
| 3 | Recruit 20-30 beta testers from signups | 20+ testers active |
| 3 | Set up feedback channel (Discord/Groups.io) | Channel created |
| 4-5 | Collect structured feedback, fix critical bugs | Average score 7+/10 |
| 6 | Send free Pro licenses to 5-10 ham YouTubers | 5+ YouTubers contacted |

### Month 3: Launch

| Week | Action | Success Metric |
|------|--------|----------------|
| 7 | Pre-sale to email list ($19 founding price) | 20+ pre-sales |
| 8 | LemonSqueezy store live (awaiting KYC) | Store live |
| 9 | Official launch post across all channels | 50+ Pro sales |
| 10 | Follow up with YouTubers for reviews | 2+ reviews published |

### Month 4-6: Growth

| Action | Ongoing |
|--------|---------|
| Reply to every customer support email within 24h | Build reputation |
| Post monthly updates / changelogs | Show momentum |
| Monitor RFWhisper for feature parity threats | Stay ahead |
| Add features requested by paying customers | Increase value |
| Write guest posts for ham radio blogs | SEO + credibility |
| Submit to eHam product reviews | Social proof |

### Month 7-12: Scale

| Action | Goal |
|--------|------|
| Launch v2 with new intelligence features -> maintenance upgrade revenue | Recurring revenue stream |
| Affiliate program: give ham YouTubers 20% commission | Scalable marketing |
| Explore adjacent markets (podcast, streaming, SDR enthusiasts) | Expand TAM |
| Localize for Japanese market (2nd largest ham radio market) | International growth |

---

## 9. Marketing Channels

### Tier 1: High-Impact, Low-Cost (Start Here)

#### YouTube (Ham Radio YouTubers)
Target these creators for free Pro license + review:
| Channel | Subscribers | Why |
|---------|-------------|-----|
| Ham Radio Crash Course | ~300K | Largest ham radio channel, reviews gear |
| DX Commander | ~100K+ | Antenna focused but huge audience |
| Ham Radio 2.0 | ~80K+ | Tech-focused, reviews software |
| K8MRD | ~50K+ | Contest/DX focused, noise is a pain point |
| OH8STN | ~50K+ | Off-grid/portable operation (offline = key selling point) |
| TheSmokinApe | ~30K+ | SDR and digital modes |

**Approach**: "Hi [Name], I built ClearBand - it's an AI noise reduction + transcription + auto-logging app for ham radio that runs completely offline. The core DSP is free, Pro Bundle unlocks the intelligence features. I'd love to send you a free Pro license if you'd be interested in trying it."

#### Reddit
- r/amateurradio (~350K members)
- r/HamRadio (~50K)
- r/RTLSDR (~150K)
- r/HamFest (smaller but engaged)

**Rule**: Be genuine, not salesy. Post a demo, answer questions, be part of the community.

#### Forums
- **QRZ.com Forums** -- Largest ham radio forum
- **eHam.net** -- Product reviews carry huge weight
- **Groups.io** -- Many active ham radio discussion groups

### Tier 2: Medium-Impact

| Channel | Strategy |
|---------|----------|
| **Facebook Groups** | Join "Amateur Radio Operators", "Ham Radio", etc. Share demo. |
| **Ham Radio Conventions** | Dayton Hamvention (May), submit for online presentation |
| **SEO / Blog** | Write articles: "How AI is Changing Ham Radio", "Best Noise Reduction for SSB" |
| **Ham Radio Podcasts** | Guest appearances on QSO Today, Ham Radio Workbench |

### Tier 3: Long-Term

| Channel | Strategy |
|---------|----------|
| **Product Hunt** | Launch for general tech audience awareness |
| **Hacker News** | Post about the tech (Tauri + Rust + AI audio) |
| **ARRL** | Pitch article for QST Magazine (largest ham radio publication, 150K+ readers) |
| **Amateur Radio clubs** | Offer presentation via Zoom to local clubs |

---

## 10. Revenue Projections

### Conservative Scenario

| Month | Pro Sales | Core Users | Pro Revenue | Cumulative |
|-------|:---:|:---:|:---:|:---:|
| 1 (Validate) | 0 | 0 | $0 | $0 |
| 2 (Beta) | 0 | 50 (beta) | $0 | $0 |
| 3 (Launch) | 40 | 200 | $1,960 ($49) | $1,960 |
| 4 | 30 | 500 | $1,470 | $3,430 |
| 5 | 35 | 800 | $1,715 | $5,145 |
| 6 | 40 | 1,200 | $1,960 | $7,105 |
| 7-12 | 250 total | 3,000 | $12,250 | $19,355 |
| **Year 1 Total** | **~395** | **~3,000** | **~$19,355** | **~$19,355** |

### Realistic Scenario

| Month | Pro Sales | Core Users | Pro Revenue | Cumulative |
|-------|:---:|:---:|:---:|:---:|
| 1-2 | 0 | 100 (beta) | $0 | $0 |
| 3 (Launch) | 80 | 500 | $3,920 | $3,920 |
| 4 | 60 | 1,000 | $2,940 | $6,860 |
| 5 | 70 | 1,500 | $3,430 | $10,290 |
| 6 | 80 | 2,000 | $3,920 | $14,210 |
| 7-12 | 500 total | 5,000 | $24,500 | $38,710 |
| **Year 1 Total** | **~790** | **~5,000** | **~$38,710** | **~$38,710** |
| + Maintenance renewals (Y2) | ~400 | -- | $7,600/yr | -- |

### Optimistic Scenario (YouTube review goes viral)

| Period | Pro Sales | Core Users | Revenue |
|--------|:---------:|:----------:|:-------:|
| Year 1 | 2,000+ | 15,000+ | $90,000+ |
| Year 2 (new + renewals) | 1,500 new + 1,000 renewals | 25,000+ | $92,500+ |

### Costs

| Item | Monthly Cost | Notes |
|------|:---:|-------|
| Domain | ~$1 | clearbandai.app |
| Landing page | ~$1.50 | Vercel (free tier) |
| LemonSqueezy | 5% + $0.50 | Per transaction |
| Code signing (Apple) | ~$8.25 | $99/year Apple Developer |
| Code signing (Windows) | ~$15-30 | EV cert for SmartScreen |
| Email (support) | $0-5 | Gmail or Fastmail |
| **Total fixed costs** | **~$25-45/mo** | Extremely low overhead |

**Break-even**: ~1 Pro sale per month covers fixed costs.

---

## 11. Risk Assessment

### High Risk

| Risk | Impact | Mitigation |
|------|--------|------------|
| RFWhisper adds transcription/callsign features | Loses intelligence moat | Move fast. Whisper integration is already done. Build brand and user base. |
| RFWhisper improves UI | Loses UX differentiator | Invest in UI/UX. Plugin system is harder to clone than a single GUI. |
| Community rejects paid Pro tier | No revenue | Core is free. Pro is $49 one-time (not subscription). Generous trial. |

### Medium Risk

| Risk | Impact | Mitigation |
|------|--------|------------|
| Low conversion from free Core to Pro | Slow growth | Optimise trial experience. Show "Try Pro free for 14 days" prominently. |
| macOS/Linux code signing issues | Bad first impression | Get Apple Developer cert, test notarization thoroughly. |
| Support burden from diverse audio setups | Time drain | Build comprehensive troubleshooting docs. FAQ page. Community forum. |

### Low Risk

| Risk | Impact | Mitigation |
|------|--------|------------|
| AI model quality not good enough | Bad reviews | Two models (RNNoise + DeepFilterNet). Fine-tuned on HF data. Full DSP chain. |
| Platform compatibility issues | Limited audience | Tauri builds are reliable. Test on Windows 10/11, macOS 12+, Ubuntu 22+. |
| Piracy | Some lost revenue | License system is built in. Goodwill matters more than DRM in a niche market. |

---

## 12. Action Checklist

### Immediate (This Week)
- [ ] Record a 3-minute demo video (before/after noise reduction + transcription demo)
- [ ] LemonSqueezy KYC verification (awaiting)
- [ ] Write the community post (for Reddit, QRZ, etc.)

### Week 2
- [ ] Post demo video to YouTube
- [ ] Post to r/amateurradio, QRZ forums, eHam
- [ ] Monitor and respond to all comments
- [ ] Track email signups daily

### Week 3-4
- [ ] Evaluate validation metrics (100+ signups? Positive sentiment?)
- [ ] If validated: recruit 20-30 beta testers
- [ ] Set up Discord or Groups.io for beta feedback
- [ ] Distribute beta Pro license keys

### Week 5-6
- [ ] Collect structured beta feedback
- [ ] Fix critical issues from beta
- [ ] Email 5-10 ham radio YouTubers with free Pro license offer
- [ ] LemonSqueezy store live

### Week 7-8
- [ ] Run pre-sale to email list ($19 founding price via FOUNDING19 code)
- [ ] If 20+ pre-sales: proceed to full launch
- [ ] Finalize store page, download links, license delivery
- [ ] Get code signing certificates (Apple Developer, Windows EV)

### Week 9-10
- [ ] **Official launch** across all channels
- [ ] Send launch email to full email list
- [ ] Post launch announcement on Reddit, QRZ, eHam, Facebook
- [ ] Follow up with YouTubers for review timing

### Week 11-12
- [ ] Monitor sales, support requests, reviews
- [ ] Address any common issues with patches
- [ ] Collect and publish testimonials
- [ ] Plan v1.1 based on user feedback

### Ongoing (Monthly)
- [ ] Publish changelog / update post
- [ ] Respond to every customer inquiry within 24h
- [ ] Monitor community mentions and RFWhisper developments
- [ ] Track Pro sales and Core adoption
- [ ] Plan next feature based on customer requests

---

## 13. Product Evolution — From Noise Filter to Radio AI Companion

### The Big Picture

ClearBand AI v1 solves **two problems**: noise + radio intelligence. Unlike the original plan that treated transcription as a v2 feature, RFWhisper's existence forces us to ship the full "Listen. Understand. Log." pipeline at launch. Noise reduction is the free entry point. Intelligence is the paid differentiator.

### Feature Roadmap: Two Horizons (compressed)

```
CORE (FREE v1.0)                      PRO ($49 v1.0)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AI Noise Reduction                     AI Intelligence Layer
  - RNNoise                             - Whisper offline transcription
  - DeepFilterNet (HF fine-tuned)       - Callsign extraction from audio
  - Auto-Notch Filter                   - Offline DXCC resolution
  - Spectral Subtraction                - Auto-logbook (ADIF export)
  - Voice Boost EQ                      - Station info overlay
  - WDRC / Limiter / Noise Gate
  - Dual-View Spectrum Analyzer
  - Audio device management
  - Cross-platform (Win/Mac/Linux)

$0 — Free, forever                    $49 one-time
"Block RFWhisper adoption"            "Revenue + moat"
```

### Feature Descriptions (v1.0 Launch)

#### Core (Free) — Complete

All features are implemented and tested. This is the same DSP pipeline that has been under development for the past year, now released as free to create an installed base.

#### Pro Bundle — Complete

These features are already built into the application (Whisper plugin, callsign tracker, auto-logbook). They are gated behind a license check. The 14-day free trial unlocks them so users can experience the full pipeline before purchasing.

### Future Horizons (Post-Launch)

| Horizon | Timeline | Features | Pricing |
|---------|----------|----------|---------|
| v1.x (post-launch) | Month 2-4 | Bug fixes, polish, user-requested improvements | Free for all paid users |
| v2.0 | Month 6-8 | Band activity detection, QRZ API auto-lookup, contest mode, propagation advisor | $19 upgrade (or maintenance) |
| v3.0 | Month 12+ | SDR native I/Q ingest, cloud sync (optional), mobile companion, plugin marketplace | $19 upgrade (or maintenance) |

### Strategic Implications

**1. Whisper + noise reduction IS the moat.** RFWhisper can match noise quality (same models). Running Whisper on radio audio requires noise-reduced input — ClearBand's pipeline is the enabling technology. RFWhisper would need to build this chain too, and they have no fine-tuned HF model.

**2. Free Core creates an installed base.** Every Core user is a potential Pro conversion. Every Core user is someone who did NOT choose RFWhisper. The goal is 5,000+ Core users in year 1.

**3. Contest operators are a premium segment.** Callsign detection directly translates to higher contest scores. The Pro Bundle is easy to justify at $49 for contesters.

**4. Accessibility opens institutional sales.** Hearing-impaired operators, radio clubs, ARES/RACES emergency groups — the transcript feature makes radio accessible. This could open ARRL partnerships or government emergency communication contracts.

### Critical Decision: Ship everything now

The original plan (v1 = noise only, v2 = intelligence) is no longer viable with RFWhisper on the scene. ClearBand must launch with the full "Listen. Understand. Log." pipeline. The good news: the intelligence features are already built. There is no engineering delay.

```
OLD STRATEGY (invalid):  Launch v1 (noise) -> validate -> build v2 -> upgrade
NEW STRATEGY:            Launch Free Core + Pro Bundle NOW -> grow installed base -> add features
```

---

## Summary

| Question | Answer |
|----------|--------|
| **Does someone need this?** | Yes. Every SSB/CW operator fights noise. RFWhisper proves demand for offline AI NR. |
| **What's the competitive threat?** | RFWhisper (GPLv3, free, same models). ClearBand's moat is the intelligence layer + polished UX. |
| **Can you sell it?** | Yes, if Core is free and Pro ($49) unlocks the intelligence layer RFWhisper lacks. |
| **How much can you make?** | Conservative: ~$19K/yr. Realistic: ~$38K/yr. With Core user base: scalable. |
| **What's the #1 thing to do right now?** | **Record a demo video showing the full Listen. Understand. Log. pipeline.** |
| **Biggest risk?** | RFWhisper adding transcription features before ClearBand establishes brand. |
| **Biggest advantage?** | Integration: NR + transcription + callsign extraction + auto-logging in one polished app. RFWhisper does not have this. |
| **Timeline to first dollar?** | 4-6 weeks from KYC approval + video. |

---

*This document is a living plan. Update it as market conditions change and RFWhisper evolves.*