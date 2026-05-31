# FocusTax — India Tax Regime Calculator FY 2025-26
## Complete Product Requirements Document

**Version:** 1.0  
**For:** Developers / AI Coding Tools  
**Scope:** Salaried Individuals, FY 2025-26 (AY 2026-27)  
**Stack:** Single HTML file (or React SPA) — no backend, no database, 100% browser-side

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Design Philosophy & UX Principles](#2-design-philosophy--ux-principles)
3. [Tech Stack](#3-tech-stack)
4. [App Architecture & Routing](#4-app-architecture--routing)
5. [Screen 1 — Landing Page](#5-screen-1--landing-page)
6. [Screen 2 — Wizard](#6-screen-2--wizard)
   - Step 1: Your Profile
   - Step 2: Your Salary
   - Step 3: House Rent (HRA)
   - Step 4: Tax-Saving Investments (80C)
   - Step 5: Health Insurance (80D)
   - Step 6: Home Loan
   - Step 7: NPS & Other Income
7. [Live Preview Panel](#7-live-preview-panel)
8. [Screen 3 — Results Page](#8-screen-3--results-page)
9. [Tax Calculation Engine](#9-tax-calculation-engine)
   - 9.1 Gross Salary Derivation
   - 9.2 Old Regime Calculation
   - 9.3 New Regime Calculation
   - 9.4 Tax Slabs (FY 2025-26)
   - 9.5 HRA Exemption Formula
   - 9.6 Section 87A Rebate & Marginal Relief
   - 9.7 Health & Education Cess
   - 9.8 Edge Cases
10. [Personalized Insights Engine](#10-personalized-insights-engine)
11. [UI Design Specification](#11-ui-design-specification)
12. [Component Library](#12-component-library)
13. [Validation Rules](#13-validation-rules)
14. [State Management Schema](#14-state-management-schema)
15. [FAQ Content for Each Step](#15-faq-content-for-each-step)

---

## 1. Product Overview

### What It Is
A single-page web app that helps salaried Indians figure out which income tax regime — Old or New — saves them more money in FY 2025-26. It is built as a guided, step-by-step wizard that uses plain language instead of tax jargon.

### The Core Problem It Solves
- Existing calculators ask for "Gross Salary" or "CTC" — most salaried people only know what lands in their bank account.
- Existing calculators ask "Enter your 80C deductions" — first-job employees don't know what that means.
- Existing calculators show a form, not a journey — overwhelming and confusing.
- Existing calculators show a number without explaining *why*, so users don't learn anything.

### The Core Innovation
**Start from take-home (in-hand) salary, not CTC or gross.** The app reverse-engineers gross salary from what the user knows: their monthly bank credit, their PF deduction, and their monthly TDS. Every question is asked in human language with worked examples.

### What This App Does NOT Cover (Out of Scope)
- Surcharge (applies only to income > ₹50 lakh — outside typical salaried scope)
- Capital gains
- Freelance / business income
- Rental income (as primary income source)
- House Property income beyond home loan interest deduction
- NRI taxation
- PDF export / download

---

## 2. Design Philosophy & UX Principles

### Tone
- Friendly, not formal. "How much PF does your company cut from your salary?" not "Enter EPF contribution."
- Reassuring: "Your data never leaves your browser. We don't store anything."
- Educational: Every step teaches the user something.

### Visual Language
- Dark-on-light. Clean white/light grey base. One accent colour (indigo/blue).
- No clutter. One question at a time, centred on screen.
- Progress is always visible (step dots + completion percentage).
- Numbers animate when they update in the preview panel.

### UX Principles
1. **One thing at a time** — Never show more than one primary question per step.
2. **Smart defaults** — Pre-fill where possible (e.g., suggest PF = ₹1,800/month if they say yes).
3. **Contextual FAQ** — Each step has a collapsible FAQ section at the bottom. Common doubts, answered simply.
4. **Live feedback** — The right panel shows a running tax estimate that updates on every keystroke.
5. **No dead ends** — Every "I don't know" has a helper tooltip or a "Skip this, use average" option.
6. **Mobile first** — On mobile, the live preview panel collapses to a sticky bottom bar showing just the two tax numbers.

---

## 3. Tech Stack

Build as a **single React SPA** (no backend required).

```
Framework:     React 18 (Vite or CRA)
Styling:       Tailwind CSS
State:         React useState / useReducer (no Redux needed)
Charts:        Recharts (for slab breakdown bar chart)
Animations:    Framer Motion (number counter animations)
Fonts:         Inter (Google Fonts)
Icons:         Lucide React
Storage:       None (no persistence needed; privacy-first)
```

All tax calculations run **100% in the browser in JavaScript**. No API calls. No data ever leaves the user's device.

---

## 4. App Architecture & Routing

```
/                → Landing Page (Screen 1)
/calculator      → Wizard + Live Preview Panel (Screen 2)
/results         → Results Page (Screen 3)
```

Use React Router v6 for navigation. Pass calculator state via React Context or URL params (base64 encoded) so the Results page can be refreshed without losing data.

### Screen Flow
```
Landing Page
    ↓ [Click "Calculate My Tax"]
Wizard Step 1 (Profile)
    ↓ [Next]
Wizard Step 2 (Salary)
    ↓ [Next]
Wizard Step 3 (HRA / Rent)
    ↓ [Next]
Wizard Step 4 (80C Investments)
    ↓ [Next]
Wizard Step 5 (Health Insurance)
    ↓ [Next]
Wizard Step 6 (Home Loan)
    ↓ [Next]
Wizard Step 7 (NPS & Other Income)
    ↓ [See My Results]
Results Page
    ↓ [Recalculate / Start Over]
Landing Page
```

---

## 5. Screen 1 — Landing Page

### Layout
Full-viewport landing page. Dark background (deep navy `#0F172A`). Single scroll, no nav hamburger needed.

### Sections (top to bottom)

#### Section A — Hero
- **Headline (large, bold):** "Find out which tax regime saves you more money"
- **Subheadline:** "A 3-minute calculator built for salaried Indians. No CA needed. Starts from what lands in your bank account."
- **CTA Button:** "Calculate My Tax →" (indigo, large, prominent)
- **Trust badge below CTA:** "🔒 Your data never leaves your browser. Nothing is stored or shared."
- **Right side (desktop):** Animated mockup of the results card — blurred/preview style — showing two regime columns with one highlighted as "Save ₹XX,XXX". This gives users confidence about what they'll get.

#### Section B — "Why this is different"
Three-column card row:
1. **"Starts from your take-home"** — "Tell us what lands in your bank. We handle the rest. No CTC or gross salary needed."
2. **"Plain language, no jargon"** — "We ask 'How much rent do you pay?' not 'Enter Section 10(13A) exemption.'"
3. **"Explains your result"** — "We don't just give you a number. We show you exactly why one regime is better for *your* situation."

#### Section C — "What we cover"
Grid of tags/pills showing all the deductions/elements handled:
`HRA` `Provident Fund` `80C Investments` `Health Insurance` `Home Loan Interest` `NPS` `Professional Tax` `Savings Interest` `FD Interest` `Standard Deduction` `Section 87A Rebate`

#### Section D — "How it works"
Three horizontal steps with icons:
1. **Answer 7 short questions** — In plain English, one at a time.
2. **Watch your tax update live** — See both regimes update in real time.
3. **Get your verdict** — Clear recommendation with slab-by-slab breakdown.

#### Section E — Result Preview (Social Proof)
A realistic-looking (but clearly labelled "Example") result card showing:
- Side-by-side: Old Regime vs New Regime
- Tax numbers visible
- "New Regime saves ₹24,500 ✓" badge
- Caption: "This is what your results will look like"

#### Section F — Footer
- "FY 2025-26 (AY 2026-27) • All calculations based on Finance Act 2025 • Built for salaried individuals"
- Privacy note: "No data is stored. This tool runs entirely in your browser."
- Disclaimer: "This tool is for educational purposes only. For personalized tax advice, consult a Chartered Accountant."

---

## 6. Screen 2 — Wizard

### Layout (Desktop)
```
┌─────────────────────────────────┬──────────────────────────────┐
│         WIZARD AREA (60%)       │    LIVE PREVIEW PANEL (40%)  │
│                                 │                              │
│  ●●●○○○○  Step 3 of 7           │  Old Regime    New Regime    │
│                                 │  ₹1,24,800     ₹89,200  ✓   │
│  [Question]                     │                              │
│  [Input]                        │  [Detailed breakdown below]  │
│  [Next Button]                  │                              │
│                                 │                              │
│  ─────────────────────          │                              │
│  ▾ FAQ / Common Doubts          │                              │
└─────────────────────────────────┴──────────────────────────────┘
```

### Layout (Mobile)
```
┌─────────────────────────────┐
│  Step 3 of 7  ●●●○○○○  43% │ ← Sticky top bar
├─────────────────────────────┤
│                             │
│  [Question + Input]         │
│  [Next Button]              │
│  [FAQ section]              │
│                             │
├─────────────────────────────┤
│  Old: ₹1,24,800 │ New: ₹89,200 ✓  │ ← Sticky bottom bar
└─────────────────────────────┘
```

### Progress Indicator
- 7 dots at the top. Filled dots = completed steps. Current = pulsing ring. Empty = future.
- Text: "Step 3 of 7" + percentage bar (e.g. 43% wide).

### Navigation
- **Back button** (top-left): Goes to previous step, preserves all entered values.
- **Next / Continue button** (bottom-right of wizard area): Disabled until required fields are filled. 
- Final step has "See My Results →" button.

---

### Step 1: Your Profile

**Step Label:** "First, a couple of basics"

**Question 1:**
> "How old are you?"

UI: Three large toggle-style cards (select one):
- **Under 60** — "I'm below 60 years old"
- **60 to 79** — "I'm a Senior Citizen"
- **80 or above** — "I'm a Super Senior Citizen"

*Why we ask:* Age determines your tax-free income limit under the old regime.

**Question 2 (appears after Q1 is answered):**
> "Which city do you live in?"

UI: Searchable dropdown with Indian cities. 
- Preselect option: "Delhi / Mumbai / Kolkata / Chennai" (Metro — marked 50% HRA city)
- All other cities default to non-metro (40% HRA city)
- Metro cities (for 50% HRA): Delhi, Mumbai, Kolkata, Chennai
- All others: Non-metro (40%)

**FAQ for Step 1:**
```
Q: Why does my age matter?
A: Under the old tax regime, the government gives seniors a higher 
   tax-free income limit. If you're 60+, you pay zero tax on a 
   larger amount. (The new regime doesn't have this benefit — same 
   slabs for everyone.)

Q: Why does my city matter?
A: If your company gives you House Rent Allowance (HRA), the 
   tax-free portion depends on whether you live in a "metro" city. 
   Delhi, Mumbai, Kolkata and Chennai get a higher 50% exemption. 
   All other cities get 40%.
```

---

### Step 2: Your Salary

**Step Label:** "Your monthly income"

**Question 1 (primary):**
> "How much money lands in your bank account every month?"

UI: Large currency input field, Indian Rupee (₹) prefix.  
Placeholder: "e.g. ₹65,000"  
Helper text below: "This is your take-home / in-hand salary — what you see credited in your bank statement each month. Don't include bonuses or variable pay."

**Question 2:**
> "Does your company deduct Provident Fund (PF/EPF) from your salary?"

UI: Yes / No toggle buttons.

If **Yes**:
> "How much PF is deducted from your salary every month?"

Sub-UI: Number input with helper text:  
"Check your payslip. It's usually labelled 'EPF Employee' or 'PF Deduction'. If you're not sure, a common amount is ₹1,800/month."  
Smart default suggestion button: "Use ₹1,800 (common for most)" 

**Question 3:**
> "Does your company deduct TDS (income tax) from your salary?"

UI: Yes / No toggle.

If **Yes**:
> "Roughly how much TDS is deducted per month?"

Sub-UI: Number input.  
Helper: "Check your payslip. It'll be labelled 'TDS' or 'Income Tax Deduction'. If it varies each month, use the last 2-3 months' average."  
Skip option: "I don't know / it varies — skip this" → treat as 0 for gross calculation (note: this is fine because TDS is just advance tax, not part of gross)

**Derived Value (shown as info, not input):**
```
We've estimated your annual gross salary as:
₹ [CALCULATED] per year
= (in-hand + PF + TDS) × 12
```

**Validation:**
- In-hand salary: required, min ₹5,000/month, max ₹25,00,000/month
- PF deduction: optional, max ₹15,000/month
- TDS: optional, max ₹2,00,000/month

**FAQ for Step 2:**
```
Q: What's the difference between in-hand salary and CTC?
A: CTC (Cost to Company) is everything your company spends on you — 
   including PF, insurance, gratuity, bonuses. In-hand (take-home) 
   is what actually gets credited to your bank. Most people know 
   their take-home but not their CTC. We start from take-home.

Q: My salary varies each month (variable pay). What should I enter?
A: Enter your fixed monthly take-home — the consistent base amount 
   you always receive. Don't include bonuses, incentives, or one-time 
   payouts. We'll keep it focused on your salary income.

Q: What is PF / EPF?
A: Provident Fund (PF) is a retirement savings scheme. If you work 
   at a company with 20+ employees, both you and your company 
   contribute ~12% of your basic salary. Your 12% share is deducted 
   from your salary before it hits your bank. This is usually ₹1,800 
   to ₹5,000/month depending on your basic salary.

Q: What is TDS?
A: Tax Deducted at Source. Your employer deducts income tax from 
   your salary every month and pays it directly to the government 
   on your behalf. It shows up on your payslip as "TDS" or "Income 
   Tax Deduction". Check your December–January payslip when TDS 
   tends to be highest.
```

---

### Step 3: House Rent (HRA)

**Step Label:** "Do you pay rent?"

**Question 1:**
> "Does your salary include a House Rent Allowance (HRA) component?"

UI: Yes / No / "I'm not sure" buttons.

"I'm not sure" shows tooltip:  
"Check your payslip or salary slip. If you see a line that says 'HRA' or 'House Rent Allowance', click Yes."

If **Yes**:
> "How much HRA does your company give you every month?"

Input: ₹ number field. Helper: "It's on your payslip, usually labelled 'HRA'."

> "What is your Basic Salary per month?"

Input: ₹ number field. Helper: "Also on your payslip, labelled 'Basic' or 'Basic Salary'. It's usually 40-50% of your gross."

**Question 2:**
> "Do you live in a rented house / apartment?"

UI: Yes / No.

If **Yes**:
> "How much rent do you pay every month?"

Input: ₹ number field. No maximum. Minimum ₹500.

> (City was already captured in Step 1 — no need to ask again. Show: "We'll use your city: [City] — [Metro/Non-Metro] for HRA calculation.")

If the user has HRA **and** pays rent → we calculate HRA exemption.  
If the user has HRA but **does not** pay rent → HRA is fully taxable (flag this clearly).  
If the user has **no HRA** but pays rent → Section 80GG may apply (show relevant note).

**Section 80GG note** (shown when: no HRA but pays rent):
> "You don't receive HRA, but you pay rent. Under Section 80GG (Old Regime only), you may claim up to ₹60,000/year as rent deduction — but only if your employer doesn't give you any HRA. We'll include this in your calculation."
> 80GG deduction = Minimum of:
> - ₹5,000 per month (₹60,000/year)
> - 25% of Total Income (after other deductions)
> - Rent paid − 10% of Total Income

**FAQ for Step 3:**
```
Q: My company doesn't give me HRA. Can I still claim rent deduction?
A: Yes, under Section 80GG in the old regime — if you don't receive 
   HRA from your employer but pay rent, you can deduct up to ₹60,000 
   per year. We'll calculate this automatically if applicable.

Q: I live with my parents. Can I claim HRA by paying rent to them?
A: Yes, this is legal! If you formally pay rent to your parents 
   (with a rent agreement and bank transfers), you can claim HRA. 
   Your parents then need to declare it as income in their ITR.

Q: I own a house in my hometown but rent in the city I work in. 
   Can I claim both home loan deduction AND HRA?
A: Yes, if your house is in a different city from where you work, 
   you can claim both the home loan interest deduction (Section 24b) 
   AND the HRA exemption. We handle this correctly.

Q: My company is in a metro but I live in a suburb. Which do I choose?
A: Choose based on your actual city of residence. If you live in 
   Gurugram/Gurgaon (not Delhi), choose Non-Metro. If you live in 
   Thane (not Mumbai), choose Non-Metro. Only the four classic metros 
   — Delhi, Mumbai, Kolkata, Chennai — qualify for the 50% HRA rate.
```

---

### Step 4: Tax-Saving Investments (80C)

**Step Label:** "Tax-saving investments"

**Intro text:**
> "Under the old tax regime, you can reduce your taxable income by up to ₹1,50,000 for certain investments and expenses. Let's add yours up."

Show a visual running total: "₹[X] of ₹1,50,000 limit used" with a progress bar.

**Show checklist of investment types. Each has a toggle (Yes/No) and an amount field that appears on Yes:**

**1. Provident Fund (PF/EPF)**
> "Your PF deduction" — [auto-filled from Step 2 × 12 if PF was entered]  
Label: "Your company deducts PF from your salary — the employee's 12% share counts here."  
If PF was entered: Show auto-filled amount with note "We've pre-filled this from Step 2."

**2. Life Insurance Premium (LIC or any)**
> "Do you pay any life insurance premium?"  
Input: Annual premium amount. Helper: "This includes premiums for term insurance, endowment plans, ULIPs — for yourself, spouse, or children."

**3. PPF (Public Provident Fund)**
> "Do you invest in a PPF account?"  
Input: Annual PPF deposit amount.

**4. ELSS Mutual Funds**
> "Do you invest in ELSS (tax-saving mutual funds)?"  
Input: Annual SIP or lump sum amount. Helper: "ELSS funds have a 3-year lock-in. They're listed under 80C on your investment statement."

**5. National Savings Certificate (NSC)**
> "Do you invest in NSC (Post Office)?"  
Input: Annual amount.

**6. Tax-Saving Fixed Deposit (5-year FD)**
> "Do you have a 5-year tax-saving FD in any bank?"  
Input: Annual deposit.

**7. Home Loan Principal Repayment**
> "Do you repay a home loan? The principal part counts here."  
Input: Annual principal repaid. Helper: "Check your home loan statement — it shows 'principal' and 'interest' portions. Only principal goes here. Interest goes in a later step."

**8. Children's Tuition Fees**
> "Do you pay school/college tuition fees for your children?"  
Input: Annual fees paid. Helper: "This is full-time education fees only. Maximum 2 children. Doesn't include hostel, transport, or development fees."

**Running Total Display:**
```
Your 80C total: ₹1,12,000 / ₹1,50,000 limit
[████████████░░░] 75% used
⚠️ You could invest ₹38,000 more in 80C to reach the full limit.
   Consider: PPF, ELSS, or additional LIC premium.
```

If total > ₹1,50,000: Show red warning "We'll cap this at ₹1,50,000 — that's the maximum deduction allowed."

**FAQ for Step 4:**
```
Q: What is 80C? I've heard this but don't fully get it.
A: Section 80C is a rule in India's tax code that says: if you 
   invest money in certain approved ways (PPF, LIC, ELSS, PF, etc.), 
   you can subtract up to ₹1,50,000 from your income before 
   calculating tax. So if you earn ₹8 lakh and invest ₹1.5 lakh 
   in 80C, your taxable income becomes ₹6.5 lakh.

Q: Does 80C work in the new tax regime?
A: No. 80C deductions are only available under the old tax regime. 
   This is a key trade-off — the old regime has higher tax rates 
   but lets you reduce your income through deductions.

Q: My PF is already deducted from salary. Should I enter it here?
A: Yes! Your employee PF contribution (the 12% your company cuts 
   from your salary) counts under 80C. We've pre-filled it from 
   what you told us in Step 2.

Q: I have multiple LIC policies. Should I add them all?
A: Yes, add the total annual premium for all policies. Note: only 
   the premium for policies up to 10× the sum assured qualifies. 
   Most regular term/endowment plans are fine.
```

---

### Step 5: Health Insurance (80D)

**Step Label:** "Health insurance"

**Intro:**
> "If you pay health insurance premiums (medical insurance), you can deduct this from your taxable income — but only in the old regime."

**Question 1:**
> "Do you pay health insurance (mediclaim) premiums for yourself, your spouse, or your children?"

UI: Yes / No

If **Yes**:
> "How much is your annual health insurance premium?"

Input: ₹ number.  
Helper: "This is the amount you pay per year for health/mediclaim insurance — for yourself, spouse, and dependent kids. Check your insurance renewal notice for the exact amount."  
Max deduction: ₹25,000 (₹50,000 if age ≥ 60)  
Note: Age was captured in Step 1 — auto-apply correct limit.

**Question 2:**
> "Do you pay health insurance for your parents?"

UI: Yes / No

If **Yes**:
> "How much is your parents' annual health insurance premium?"

Input: ₹ number.

> "Are your parents Senior Citizens (60 years or older)?"

UI: Yes / No  
(This determines 80D limit: ₹25,000 if parents < 60, ₹50,000 if parents ≥ 60)

**Deduction Summary (shown live):**
```
Your 80D deduction:
• You + family: ₹22,000 (max ₹25,000)
• Parents (Senior): ₹44,000 (max ₹50,000)
Total 80D: ₹66,000
```

**FAQ for Step 5:**
```
Q: My company gives me group health insurance. Can I still claim 80D?
A: Only if you personally pay a premium for additional top-up or 
   personal coverage. Company-provided group insurance (where you 
   pay nothing out of pocket) does NOT qualify for 80D deduction.

Q: I pay premium for my parents' health insurance. Does that count?
A: Yes! Premiums paid for your parents' health insurance is 
   deductible separately under 80D — up to ₹25,000 if they're under 
   60, or ₹50,000 if they're Senior Citizens (60+).

Q: What if my parents don't have health insurance?
A: Senior citizens (60+) without health insurance can claim 
   medical expenditure up to ₹50,000 under 80D instead. 
   (We'll handle this if applicable.)
```

---

### Step 6: Home Loan

**Step Label:** "Home loan (if any)"

**Question 1:**
> "Do you have a home loan?"

UI: Yes / No

If **No** → skip to Step 7.

If **Yes**:
> "How much home loan interest did you pay in the last financial year (April 2025 to March 2026)?"

Input: ₹ annual interest paid.  
Helper: "This is the **interest** part only — not the EMI. Your bank sends a loan statement every March/April that shows exactly how much was 'interest' and how much was 'principal' repaid."  
Button: "I don't have the exact number" → show formula: "Approximate interest = (Loan outstanding × interest rate)"

> "Is this home self-occupied or rented out?"

UI: Two cards:
- **Self-occupied** — "I live in this house"
- **Rented out (Let-out)** — "I've rented this house to someone else"

**If self-occupied:**
- Section 24(b) deduction: Up to ₹2,00,000/year (old regime only for self-occupied)
- New regime: ₹0 deduction for self-occupied property interest
- Show note: "The maximum interest deduction for a self-occupied home is ₹2,00,000/year under the old regime. If you paid more, we cap it at ₹2 lakh."

**If rented out (let-out):**
- Annual Rental Income input: "How much rent income do you receive from this property per year?"
- Deduction: 30% standard deduction on rental income + full interest deduction (no ₹2L cap for let-out under old regime)
- NOTE: Under new regime, let-out property interest CAN be claimed under Section 24(b) — no limit. Include this in new regime calculation too.
- Net House Property Income = Rental Income × 70% (after 30% standard deduction) − Interest Paid
- If this is negative (loss), it can be set off against salary income up to ₹2 lakh under the old regime
- Under the new regime: Loss from let-out property CANNOT be set off against salary income

**FAQ for Step 6:**
```
Q: Where do I find how much interest I paid?
A: Your bank sends a "Home Loan Interest Certificate" or "Provisional 
   Certificate" every year — usually in March or April. It shows the 
   exact split between principal repaid and interest paid. You can 
   also download it from your bank's net banking portal.

Q: My EMI is ₹45,000/month. How much of that is interest?
A: The interest portion is higher in early years of a loan and 
   decreases over time. As a rough guide: for a ₹50L loan at 8.5%, 
   a ₹45,000 EMI in the first 5 years is roughly 70-75% interest 
   (~₹32,000-34,000/month) and 25-30% principal. Use your bank 
   statement for exact numbers.

Q: Can I claim both HRA and home loan interest?
A: Yes! If you own a house in one city but rent in another city for 
   work, you can claim both. We handle this correctly.
```

---

### Step 7: NPS & Other Income

**Step Label:** "Almost done — a few last items"

**Sub-section A: NPS (National Pension System)**

**Question 1:**
> "Does your company contribute to your NPS (National Pension System) account?"

UI: Yes / No  
Helper: "Some employers deposit money into your NPS account as a benefit. Check your payslip — it may show 'Employer NPS' or 'NPS Employer Contribution'."

If **Yes**:
> "How much does your company deposit into your NPS every month?"

Input: ₹ monthly amount.  
Helper: "Or enter as % of basic: [% field] — it's usually 10% or 14% of basic salary."  
Note: Deductible under **Section 80CCD(2)** — available in BOTH regimes. Limit: 14% of basic salary (Budget 2025 increased from 10%). This is in addition to the 80C limit.

**Question 2:**
> "Do you personally invest in NPS (over and above any company contribution)?"

UI: Yes / No  
Helper: "This is your own voluntary NPS investment — separate from what your company does."

If **Yes**:
> "How much do you invest in NPS per year on your own?"

Input: ₹ annual.  
Note: Deductible under **Section 80CCD(1B)** — ₹50,000 limit (old regime only). Over and above the ₹1.5L under 80C.

**Sub-section B: Other Income**

**Question 3:**
> "Do you earn interest on savings accounts, fixed deposits, or recurring deposits?"

UI: Yes / No  
Helper: "This includes interest from savings accounts, bank FDs, post office deposits — shown in your bank statement or Form 26AS."

If **Yes**:
> "How much total interest income did you earn in the year?"

Input: ₹ annual.  
Note on deduction:
- Under old regime for under 60: 80TTA gives ₹10,000 deduction on **savings account** interest only (not FD)
- Under old regime for 60+: 80TTB gives ₹1,00,000 deduction on interest from savings + FD + RD (Budget 2025 increased limit to ₹1L for senior citizens)

Show breakdown: "Of your total interest income, how much is from savings account vs FD?"
- Savings account interest: ₹ [input] → 80TTA applies (max ₹10,000, non-seniors)
- FD/RD interest: ₹ [input] → fully taxable for under 60; covered by 80TTB for 60+

**Sub-section C: Professional Tax**

**Question 4:**
> "Does your company deduct Professional Tax from your salary every month?"

UI: Yes / No / "I don't know"  
Helper: "Professional tax is a small state government tax. It's usually ₹150-₹200/month (max ₹2,500/year). Check your payslip — it'll show 'PT' or 'Professional Tax'. Not all states have it."

If **Yes**:
> "How much professional tax is deducted per year?"

Input: ₹ annual (suggest: ₹2,400 default).  
Max: ₹2,500.  
Note: Professional tax is deductible from gross salary in the **old regime only**.

**FAQ for Step 7:**
```
Q: What is NPS and should I invest in it?
A: NPS (National Pension System) is a government-backed retirement 
   savings scheme. Under the old regime, you can invest ₹50,000 more 
   per year in NPS (on top of your ₹1.5L 80C limit) and save extra 
   tax. Under the new regime, only your employer's NPS contribution 
   is deductible — your own voluntary NPS investment has no tax 
   benefit. If you're under the old regime and haven't maxed out 
   NPS, it's often worth considering.

Q: I don't pay professional tax. Is that normal?
A: Yes! Professional tax is a state government levy and not all 
   states charge it. Maharashtra, Karnataka, West Bengal, Tamil Nadu 
   and a few others do — up to ₹2,500/year. States like Delhi, 
   Rajasthan, Haryana do NOT have professional tax.

Q: The interest from my savings account is ₹3,000 — is that taxable?
A: Under the old regime: No! The first ₹10,000 of savings account 
   interest is fully exempt under Section 80TTA. So ₹3,000 would 
   be entirely tax-free. Under the new regime: It's fully taxable.

Q: What is 80TTA vs 80TTB?
A: 80TTA is for taxpayers under 60 — covers savings account interest 
   only, up to ₹10,000/year. 80TTB is for Senior Citizens (60+) — 
   covers savings + FD + RD interest, up to ₹1,00,000/year (Budget 
   2025 increased this limit from ₹50,000 to ₹1,00,000).
```

---

## 7. Live Preview Panel

### Purpose
A persistent right-side panel (desktop) or sticky bottom bar (mobile) that shows a running tax comparison between the two regimes. Updates on every field change.

### Display Hierarchy

**Top section — The Answer:**
```
┌─────────────────────────────────────────┐
│   OLD REGIME        NEW REGIME          │
│   ₹1,24,680    vs   ₹89,200  ← BETTER  │
│                     Saves ₹35,480 more  │
│   (est. on incomplete data)             │
└─────────────────────────────────────────┘
```

When data is incomplete (early steps), show "Estimated" label. When all steps are complete, remove the label.

**Middle section — Taxable Income Breakdown:**

Two columns (Old | New) showing:
```
Gross Salary:              ₹12,00,000   ₹12,00,000
− Standard Deduction:        −₹50,000    −₹75,000
− HRA Exemption:             −₹96,000         −₹0
− Professional Tax:           −₹2,400         −₹0
− 80C Deductions:           −₹1,50,000        −₹0
− 80D (Health):              −₹47,000         −₹0
− Home Loan Interest:        −₹1,60,000        −₹0
− 80CCD(1B) NPS:             −₹50,000         −₹0
─────────────────────────────────────────────────
Taxable Income:              ₹6,44,600   ₹11,25,000
```

**Bottom section — Tax Slabs Table:**

Two mini slab-by-slab tables, one for each regime.  
Example (New Regime):
```
Slab                Rate    Tax
₹0 – ₹4,00,000     0%      ₹0
₹4,00,001–₹8,00,000  5%    ₹20,000
₹8,00,001–₹11,25,000 10%   ₹32,500
─────────────────────────────────
Tax before cess:            ₹52,500
Section 87A Rebate:         −₹0
Cess (4%):                  +₹2,100
─────────────────────────────────
Total Tax:                  ₹54,600
```

**Animation behavior:**
- When a field changes, numbers in the preview animate (count up/down) over 400ms.
- The "better" column gets a green highlight border.
- If the gap between regimes widens, show a brief green flash animation.

**Caveat text (shown until Step 7 is complete):**
> "📊 Estimate updates as you answer. Based on answers so far."

---

## 8. Screen 3 — Results Page

### Layout
Full-page results. White/light background. No wizard chrome. Clean, readable.

---

### Section A — The Verdict (Hero)

```
┌───────────────────────────────────────────────────────────────┐
│                                                               │
│   🎉  Go with the New Tax Regime                              │
│       You save ₹35,480 in tax this year                       │
│                                                               │
│       New Regime Tax:  ₹89,200                               │
│       Old Regime Tax:  ₹1,24,680                             │
│                                                               │
│       [Recalculate]   [Share Result]                          │
└───────────────────────────────────────────────────────────────┘
```

- If old regime is better: "Go with the Old Tax Regime. You save ₹XX,XXX."
- If both are equal: "Both regimes give you the same tax. Go with New — it's simpler."
- Color: Green background for verdict. Large, bold numbers.
- Includes monthly equivalent: "That's ₹2,957/month back in your pocket."

---

### Section B — Side-by-Side Comparison Card

Full-width table:

| | Old Regime | New Regime |
|---|---|---|
| Gross Salary | ₹12,00,000 | ₹12,00,000 |
| Standard Deduction | −₹50,000 | −₹75,000 |
| HRA Exemption | −₹96,000 | ₹0 |
| Professional Tax | −₹2,400 | ₹0 |
| 80C Deductions | −₹1,50,000 | ₹0 |
| 80D Health Insurance | −₹47,000 | ₹0 |
| Home Loan Interest | −₹1,60,000 | ₹0 |
| NPS (80CCD 1B) | −₹50,000 | ₹0 |
| Employer NPS (80CCD 2) | −₹28,000 | −₹28,000 |
| **Taxable Income** | **₹6,44,600** | **₹11,25,000** |

Highlighted row: "Taxable Income" — bold, accented.

---

### Section C — Slab-by-Slab Tax Breakdown

Two side-by-side tables. Each shows all applicable slabs.

**Old Regime (for under 60 example):**
| Income Slab | Rate | Tax |
|---|---|---|
| ₹0 – ₹2,50,000 | 0% | ₹0 |
| ₹2,50,001 – ₹5,00,000 | 5% | ₹12,500 |
| ₹5,00,001 – ₹6,44,600 | 20% | ₹28,920 |
| **Tax before rebate** | | **₹41,420** |
| Section 87A Rebate | | ₹0 |
| 4% Cess | | +₹1,657 |
| **Total Tax** | | **₹43,077** |

**New Regime:**
| Income Slab | Rate | Tax |
|---|---|---|
| ₹0 – ₹4,00,000 | 0% | ₹0 |
| ₹4,00,001 – ₹8,00,000 | 5% | ₹20,000 |
| ₹8,00,001 – ₹11,25,000 | 10% | ₹32,500 |
| **Tax before rebate** | | **₹52,500** |
| Section 87A Rebate | | ₹0 |
| 4% Cess | | +₹2,100 |
| **Total Tax** | | **₹54,600** |

---

### Section D — Visual Chart

**Bar chart** showing both regimes side by side:
- X-axis: Income ranges
- Two bars per range: Old Regime (blue) vs New Regime (green)
- Clear labels showing tax in each slab

Use Recharts `BarChart`.

---

### Section E — What Influenced Your Result (Personalized Education)

Title: **"Why [Regime] is better for you — explained in plain English"**

Show a list of "insight cards", each explaining one factor. These are generated dynamically based on user inputs.

**Card format:**
```
[Icon] [Factor name]
[Plain English explanation]
[Impact: "Saved you ₹XX,XXX in old regime" or "Didn't apply in new regime"]
```

**Example insight cards (logic driven — show only relevant ones):**

1. **Your HRA Exemption** 🏠
   > "Because you pay ₹18,000/month rent in Mumbai, you can exempt ₹96,000/year from tax in the old regime. The new regime doesn't allow this at all — so this single factor alone brings your old regime tax significantly lower."
   > Impact: "₹96,000 less taxable income in old regime = saves ~₹28,800 in tax"

2. **Your ₹1,50,000 in 80C investments** 💰
   > "You've fully utilized the ₹1.5 lakh 80C limit through PF, LIC, and ELSS. This shrinks your old-regime taxable income by ₹1.5 lakh. In the new regime, none of these count as deductions."
   > Impact: "₹1,50,000 less taxable income = saves ~₹45,000 in tax under old regime"

3. **Your Home Loan Interest** 🏡
   > "You paid ₹1,60,000 in home loan interest. Under the old regime, this is fully deductible up to ₹2 lakh. Under the new regime, self-occupied property interest gets nothing."
   > Impact: "₹1,60,000 less taxable income = saves ~₹48,000 in tax under old regime"

4. **Section 87A Rebate** 🎁
   > "Under the new regime, anyone earning up to ₹12 lakh (taxable) pays zero tax thanks to the Section 87A rebate — a ₹60,000 benefit. Your taxable income of ₹11.25 lakh falls under this limit, so you'd pay zero tax under the new regime before cess!"
   > Impact: "Zero tax on ₹11.25 lakh taxable income"

5. **Standard Deduction** 📄
   > "Everyone who earns a salary gets a flat standard deduction. In the new regime, it's ₹75,000 — ₹25,000 more than the old regime's ₹50,000. Small benefit for new regime."
   > Impact: "₹25,000 extra deduction in new regime"

---

### Section F — Practical Suggestions

Title: **"How to reduce your tax further — based on your situation"**

Generate 2-5 actionable suggestions based on the user's data. Show only suggestions that are actually relevant.

**Suggestion logic:**

**S1: 80C not maxed (old regime users)**
> Trigger: 80C total < ₹1,50,000 AND old regime is recommended  
> "You've used ₹1,12,000 of your ₹1,50,000 80C limit. Investing ₹38,000 more in PPF, ELSS, or NPS could save you an additional ₹[calculated amount] in tax. A monthly PPF deposit of ₹3,200 would close this gap."

**S2: NPS 80CCD(1B) not used (old regime users)**
> Trigger: 80CCD1B = 0 AND old regime is recommended AND taxable income > 5L  
> "You haven't used the extra ₹50,000 NPS deduction available under Section 80CCD(1B) — this is OVER and ABOVE your ₹1.5L 80C limit. Investing ₹50,000/year in NPS could save you another ₹[calculated] in tax. That's roughly ₹4,167/month."

**S3: No health insurance**
> Trigger: 80D = 0 AND old regime recommended  
> "You haven't claimed any health insurance deduction. A basic family health cover (₹5L sum insured) typically costs ₹10,000-₹18,000/year. Under the old regime, this is fully deductible under 80D — and you get health coverage too."

**S4: Close to 12L threshold (new regime)**
> Trigger: New regime taxable income between ₹12,00,001 and ₹12,75,000  
> "Your taxable income is just ₹[X] above the ₹12 lakh rebate limit. If you can increase your employer's NPS contribution, you'd bring your taxable income below ₹12 lakh and pay zero tax. Talk to your HR team about restructuring your salary."

**S5: No rent deduction (new employee)**
> Trigger: No HRA claimed AND old regime recommended AND income > 5L  
> "If you move to a rented accommodation (or if you're already paying rent to family), you can potentially claim HRA deduction next year. This could significantly reduce your old-regime tax."

**S6: High home loan interest close to ₹2L cap**
> Trigger: Home loan interest entered > ₹2,00,000 AND old regime used  
> "Your home loan interest of ₹X exceeds the ₹2,00,000 deduction limit. The extra ₹[X] isn't deductible. However, if you have a co-applicant (spouse), they can separately claim their half of the interest — potentially unlocking double the benefit."

**S7: Senior citizen with no 80TTB claimed**
> Trigger: Age ≥ 60 AND interest income = 0 AND old regime  
> "As a Senior Citizen, you're eligible for a ₹1,00,000 deduction on FD/RD/savings interest (Section 80TTB) under the old regime. If you have any fixed deposits or savings, make sure to declare that interest income — you won't pay tax on the first ₹1 lakh of it."

---

### Section G — Footer CTA

- "Not happy with your tax? Talk to a CA." [Link placeholder]
- "These calculations are for FY 2025-26 based on Finance Act 2025. Consult a tax professional for personalized advice."
- "Recalculate" button → back to Step 1

---

## 9. Tax Calculation Engine

This section defines the **exact formulas and logic** for all tax calculations. Implement these precisely.

---

### 9.1 Gross Salary Derivation

The user inputs are:
- `monthlyInhand` — monthly take-home salary (₹)
- `monthlyPF` — employee PF deduction per month (₹, or 0 if none)
- `monthlyTDS` — TDS deducted per month (₹, or 0 if unknown)
- `annualProfessionalTax` — professional tax per year (₹, default 0)

```javascript
// Gross monthly = in-hand + PF employee share + TDS
// Professional tax is already included in the deduction from gross
const grossMonthly = monthlyInhand + monthlyPF + monthlyTDS;
const annualGross = grossMonthly * 12;
```

**Note on Basic Salary estimation (needed for HRA calculation):**

If the user provides HRA details, they also provide their `basicSalaryMonthly` directly. If they don't know their basic salary, estimate it:
```javascript
const estimatedBasicMonthly = annualGross * 0.40 / 12; // 40% of gross as default
```
Always use actual user-provided basic salary if available.

---

### 9.2 Old Regime Calculation

```javascript
function calculateOldRegime(inputs) {
  const {
    annualGross,
    age,              // "below60" | "60to79" | "80plus"
    city,             // "metro" | "nonmetro"
    hraReceived,      // annual HRA from employer (0 if none)
    basicSalaryAnnual,// annual basic salary
    rentPaidAnnual,   // annual rent paid (0 if not renting)
    pf80C,            // employee PF annual (counts in 80C)
    otherInvestments80C, // other 80C: LIC + PPF + ELSS + NSC + FD + tuition
    homeLoanPrincipal,// included in 80C
    section80D_self,  // health insurance premium self+family
    section80D_parents,// health insurance premium parents
    parentsAreSenior, // boolean
    homeLoanInterest, // annual home loan interest
    homePropertyType, // "self_occupied" | "let_out" | "none"
    rentalIncome,     // annual rental income (if let_out)
    nps80CCD1B,       // voluntary NPS contribution (max 50000)
    npsEmployer80CCD2,// employer NPS contribution
    basicSalaryAnnual, // needed for 80CCD2 cap
    savingsInterest,  // annual savings account interest
    fdInterest,       // annual FD/RD interest
    annualProfessionalTax, // max 2500
    hasHRA            // boolean: does employer give HRA?
  } = inputs;

  // STEP 1: Salary Income
  let salaryIncome = annualGross;

  // STEP 2: Deduct Standard Deduction (Old Regime: ₹50,000)
  const standardDeduction = 50000;
  salaryIncome -= standardDeduction;

  // STEP 3: HRA Exemption (Section 10(13A))
  let hraExemption = 0;
  if (hasHRA && rentPaidAnnual > 0) {
    const metroPercent = city === "metro" ? 0.50 : 0.40;
    const salaryForHRA = basicSalaryAnnual; // Basic + DA (use basic for private sector)
    
    const option1 = hraReceived;                              // Actual HRA received
    const option2 = rentPaidAnnual - (0.10 * salaryForHRA);   // Rent − 10% of salary
    const option3 = metroPercent * salaryForHRA;               // 50% or 40% of salary
    
    hraExemption = Math.max(0, Math.min(option1, option2, option3));
  }
  // Section 80GG (no HRA from employer but pays rent):
  let section80GG = 0;
  if (!hasHRA && rentPaidAnnual > 0) {
    // 80GG = min of: ₹5000/month (₹60000/year), 25% of GTI (approx), rent - 10% income
    // Simplified: use ₹60,000 as max, compute after taxable income is known (approximation)
    const ggg_a = 60000;
    const ggg_b = rentPaidAnnual - (0.10 * annualGross);
    // 25% of GTI is complex — approximate as 25% of (annualGross - standardDeduction - hraExemption)
    const approxGTI = annualGross - standardDeduction;
    const ggg_c = 0.25 * approxGTI;
    section80GG = Math.max(0, Math.min(ggg_a, ggg_b, ggg_c));
  }

  // STEP 4: Deduct HRA Exemption from salary
  salaryIncome -= hraExemption;

  // STEP 5: Deduct Professional Tax (from salary)
  salaryIncome -= Math.min(annualProfessionalTax, 2500);

  // STEP 6: House Property Income
  let housePropertyIncome = 0;
  if (homePropertyType === "self_occupied") {
    // Interest deduction capped at ₹2,00,000 (creates a loss which offsets salary)
    const interestDeduction = Math.min(homeLoanInterest, 200000);
    housePropertyIncome = -interestDeduction; // negative = loss
  } else if (homePropertyType === "let_out") {
    // Net Annual Value = Rental Income (no municipal taxes in our simplified version)
    const nav = rentalIncome;
    const standardDeductionHP = nav * 0.30; // 30% standard deduction on rental
    const netRentalIncome = nav - standardDeductionHP - homeLoanInterest;
    housePropertyIncome = netRentalIncome;
    // If negative, can set off against salary up to ₹2,00,000
    if (housePropertyIncome < 0) {
      housePropertyIncome = Math.max(housePropertyIncome, -200000);
    }
  }

  // STEP 7: Other Income (Interest)
  const totalInterestIncome = savingsInterest + fdInterest;

  // STEP 8: Gross Total Income (GTI)
  let gti = salaryIncome + housePropertyIncome + totalInterestIncome;

  // STEP 9: Chapter VI-A Deductions

  // 80C (max ₹1,50,000)
  const total80C = Math.min(pf80C + otherInvestments80C + homeLoanPrincipal, 150000);

  // 80D: Health Insurance
  const selfLimit = age === "below60" ? 25000 : 50000; // Senior citizen higher limit
  const parentsLimit = parentsAreSenior ? 50000 : 25000;
  const deduction80D = Math.min(section80D_self, selfLimit) + Math.min(section80D_parents, parentsLimit);

  // 80CCD(1B): Voluntary NPS (max ₹50,000, only old regime, in addition to 80C)
  const deduction80CCD1B = Math.min(nps80CCD1B, 50000);

  // 80CCD(2): Employer NPS (max 14% of basic, available in BOTH regimes)
  const deduction80CCD2 = Math.min(npsEmployer80CCD2, basicSalaryAnnual * 0.14);

  // 80TTA / 80TTB: Interest Income Deduction
  let interestDeduction = 0;
  if (age === "below60") {
    // 80TTA: only savings account interest, max ₹10,000
    interestDeduction = Math.min(savingsInterest, 10000);
  } else {
    // 80TTB (senior/super-senior): savings + FD + RD, max ₹1,00,000 (Budget 2025 increased)
    interestDeduction = Math.min(totalInterestIncome, 100000);
  }

  // 80GG (if applicable)
  const deduction80GG = section80GG;

  // Total Chapter VI-A Deductions
  const totalDeductions = total80C + deduction80D + deduction80CCD1B + 
                          deduction80CCD2 + interestDeduction + deduction80GG;

  // STEP 10: Net Taxable Income
  let taxableIncome = Math.max(0, gti - totalDeductions);

  // STEP 11: Apply Tax Slabs
  const taxBeforeRebate = applyOldRegimeSlabs(taxableIncome, age);

  // STEP 12: Section 87A Rebate (Old Regime: max ₹12,500 if taxable income ≤ ₹5,00,000)
  let rebate87A = 0;
  if (taxableIncome <= 500000) {
    rebate87A = Math.min(taxBeforeRebate, 12500);
  }

  // STEP 13: Cess (4% on tax after rebate)
  const taxAfterRebate = taxBeforeRebate - rebate87A;
  const cess = taxAfterRebate * 0.04;
  const totalTax = Math.round(taxAfterRebate + cess);

  return {
    totalTax,
    taxableIncome,
    gti,
    deductions: { total80C, deduction80D, deduction80CCD1B, deduction80CCD2,
                  hraExemption, standardDeduction, interestDeduction, 
                  professionalTax: annualProfessionalTax, deduction80GG },
    taxBeforeRebate,
    rebate87A,
    cess,
    slabBreakdown: getOldRegimeSlabBreakdown(taxableIncome, age)
  };
}
```

---

### 9.3 New Regime Calculation

```javascript
function calculateNewRegime(inputs) {
  const {
    annualGross,
    basicSalaryAnnual,
    npsEmployer80CCD2, // Employer NPS — allowed in new regime too
    rentalIncome,
    homeLoanInterest,
    homePropertyType,  // only let-out interest deductible in new regime
  } = inputs;

  // STEP 1: Start with Gross Salary
  let salaryIncome = annualGross;

  // STEP 2: Standard Deduction (New Regime: ₹75,000)
  const standardDeduction = 75000;
  salaryIncome -= standardDeduction;

  // STEP 3: Employer NPS Contribution 80CCD(2) — allowed in new regime
  const deduction80CCD2 = Math.min(npsEmployer80CCD2, basicSalaryAnnual * 0.14);
  salaryIncome -= deduction80CCD2;

  // STEP 4: House Property (only let-out interest allowed in new regime)
  let housePropertyIncome = 0;
  if (homePropertyType === "let_out") {
    const nav = rentalIncome;
    const standardDeductionHP = nav * 0.30;
    const netRentalIncome = nav - standardDeductionHP - homeLoanInterest;
    housePropertyIncome = netRentalIncome;
    // NOTE: Loss from let-out property CANNOT be set off against salary in new regime
    // If loss, it's ₹0 (no set-off allowed)
    if (housePropertyIncome < 0) housePropertyIncome = 0;
  }
  // Self-occupied: NO interest deduction in new regime

  // STEP 5: Other income (fully taxable in new regime — no 80TTA/80TTB)
  const totalInterestIncome = (inputs.savingsInterest || 0) + (inputs.fdInterest || 0);

  // STEP 6: Net Taxable Income
  let taxableIncome = Math.max(0, salaryIncome + housePropertyIncome + totalInterestIncome);

  // STEP 7: Apply New Regime Slabs
  const taxBeforeRebate = applyNewRegimeSlabs(taxableIncome);

  // STEP 8: Section 87A Rebate (New Regime: ₹60,000 if taxable income ≤ ₹12,00,000)
  let rebate87A = 0;
  if (taxableIncome <= 1200000) {
    rebate87A = Math.min(taxBeforeRebate, 60000);
  }

  // STEP 9: Marginal Relief (for income just above ₹12,00,000)
  // Tax should not exceed (Taxable Income − ₹12,00,000)
  const taxAfterRebateBeforeMarginalRelief = taxBeforeRebate - rebate87A;
  let marginalRelief = 0;
  if (taxableIncome > 1200000 && taxableIncome < 1275000) {
    const excessIncome = taxableIncome - 1200000;
    if (taxAfterRebateBeforeMarginalRelief > excessIncome) {
      marginalRelief = taxAfterRebateBeforeMarginalRelief - excessIncome;
    }
  }

  // STEP 10: Cess
  const taxAfterRebate = Math.max(0, taxBeforeRebate - rebate87A - marginalRelief);
  const cess = taxAfterRebate * 0.04;
  const totalTax = Math.round(taxAfterRebate + cess);

  return {
    totalTax,
    taxableIncome,
    standardDeduction,
    deduction80CCD2,
    taxBeforeRebate,
    rebate87A,
    marginalRelief,
    cess,
    slabBreakdown: getNewRegimeSlabBreakdown(taxableIncome)
  };
}
```

---

### 9.4 Tax Slabs (FY 2025-26)

#### Old Regime Slabs

```javascript
function applyOldRegimeSlabs(taxableIncome, age) {
  let tax = 0;
  
  if (age === "below60") {
    // Basic Exemption: ₹2,50,000
    if (taxableIncome <= 250000) return 0;
    if (taxableIncome > 250000)  tax += Math.min(taxableIncome - 250000, 250000) * 0.05; // 2.5L to 5L = 5%
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  
  else if (age === "60to79") {
    // Senior Citizen: Basic Exemption ₹3,00,000
    if (taxableIncome <= 300000) return 0;
    if (taxableIncome > 300000)  tax += Math.min(taxableIncome - 300000, 200000) * 0.05; // 3L to 5L = 5%
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  
  else if (age === "80plus") {
    // Super Senior Citizen: Basic Exemption ₹5,00,000
    if (taxableIncome <= 500000) return 0;
    if (taxableIncome > 500000)  tax += Math.min(taxableIncome - 500000, 500000) * 0.20; // 5L to 10L = 20%
    if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;               // 10L+ = 30%
  }
  
  return Math.round(tax);
}
```

#### New Regime Slabs (FY 2025-26 — same for ALL age groups)

```javascript
function applyNewRegimeSlabs(taxableIncome) {
  // Budget 2025 New Regime Slabs
  let tax = 0;
  if (taxableIncome <= 400000) return 0;                                                  // 0-4L = 0%
  if (taxableIncome > 400000)  tax += Math.min(taxableIncome - 400000, 400000) * 0.05;   // 4L-8L = 5%
  if (taxableIncome > 800000)  tax += Math.min(taxableIncome - 800000, 400000) * 0.10;   // 8L-12L = 10%
  if (taxableIncome > 1200000) tax += Math.min(taxableIncome - 1200000, 400000) * 0.15;  // 12L-16L = 15%
  if (taxableIncome > 1600000) tax += Math.min(taxableIncome - 1600000, 400000) * 0.20;  // 16L-20L = 20%
  if (taxableIncome > 2000000) tax += Math.min(taxableIncome - 2000000, 400000) * 0.25;  // 20L-24L = 25%
  if (taxableIncome > 2400000) tax += (taxableIncome - 2400000) * 0.30;                  // 24L+ = 30%
  return Math.round(tax);
}
```

---

### 9.5 HRA Exemption Formula

```javascript
function calculateHRAExemption(hraReceived, basicSalaryAnnual, rentPaidAnnual, city) {
  // city: "metro" (Delhi/Mumbai/Kolkata/Chennai) or "nonmetro"
  if (rentPaidAnnual <= 0) return 0;
  
  const metroFactor = city === "metro" ? 0.50 : 0.40;
  
  const option1 = hraReceived;                                    // Actual HRA received
  const option2 = Math.max(0, rentPaidAnnual - 0.10 * basicSalaryAnnual); // Rent - 10% of basic
  const option3 = metroFactor * basicSalaryAnnual;                // 50% or 40% of basic
  
  return Math.floor(Math.min(option1, option2, option3));
}
```

**Example:**
```
Basic: ₹5,00,000/year | HRA received: ₹2,40,000/year | Rent paid: ₹2,16,000/year | City: Non-metro

Option 1 (actual HRA):  ₹2,40,000
Option 2 (rent − 10%):  ₹2,16,000 − ₹50,000 = ₹1,66,000
Option 3 (40% of basic): ₹2,00,000

HRA Exemption = min(₹2,40,000, ₹1,66,000, ₹2,00,000) = ₹1,66,000
```

---

### 9.6 Section 87A Rebate & Marginal Relief

#### Old Regime 87A:
- If taxable income ≤ ₹5,00,000: Rebate = min(tax, ₹12,500) → effectively zero tax up to ₹5L
- If taxable income > ₹5,00,000: No rebate

#### New Regime 87A:
- If taxable income ≤ ₹12,00,000: Rebate = min(tax, ₹60,000) → effectively zero tax up to ₹12L
- If taxable income > ₹12,00,000: No rebate

#### Marginal Relief (New Regime Only):
Applicable when taxable income is slightly above ₹12,00,000. The rule ensures that the tax paid does not exceed the income above ₹12 lakh.

```javascript
// After 87A rebate is ₹0 (income > 12L), check marginal relief
if (taxableIncome > 1200000) {
  const normalTax = taxBeforeRebate; // Full tax, no rebate
  const excessOverLimit = taxableIncome - 1200000;
  
  if (normalTax > excessOverLimit) {
    // Marginal relief = tax − excess income above limit
    marginalRelief = normalTax - excessOverLimit;
  }
}
```

**Example:** Taxable Income = ₹12,50,000
- Tax at slabs: ₹4L@0 + ₹4L@5%(₹20K) + ₹4L@10%(₹40K) + ₹50K@15%(₹7.5K) = ₹67,500
- No 87A rebate (income > 12L)
- Excess over ₹12L = ₹50,000
- Marginal Relief = ₹67,500 − ₹50,000 = ₹17,500
- Tax after marginal relief = ₹67,500 − ₹17,500 = ₹50,000
- Cess = ₹50,000 × 4% = ₹2,000
- Total Tax = ₹52,000

---

### 9.7 Health & Education Cess

```javascript
// Applied on income tax after rebate and marginal relief
const cess = (taxAfterRebateAndRelief) * 0.04;
// Always 4%, regardless of regime or income level (surcharge excluded from this tool's scope)
```

---

### 9.8 Edge Cases

Document all edge cases and how to handle them:

| Scenario | Handling |
|---|---|
| PF contribution > ₹21,600/year (more than 12% of ₹15K basic) | Still valid for higher-earning employees; no cap on 80C input. But total 80C capped at ₹1.5L |
| Monthly in-hand < ₹5,000 | Show warning: "This seems very low. Please double-check." Minimum ₹5,000 enforced |
| Rent paid > 10% of basic (normal case) | HRA calculation proceeds normally. Note: if rent < 10% of basic, HRA exemption = 0 |
| Rent paid but no HRA from employer | Route to Section 80GG calculation |
| Home loan interest > ₹2,00,000 (self-occupied) | Cap at ₹2,00,000. Show note: "Your interest exceeds the ₹2L deduction limit. Extra ₹X is not deductible under old regime" |
| Net house property loss (let-out property) | Old regime: set off up to ₹2L against salary. New regime: loss treated as 0 (no set-off) |
| 80C total > ₹1,50,000 | Automatically cap at ₹1,50,000. Show "capped" label in UI |
| NPS employer contribution > 14% of basic | Cap at 14% of basic |
| Taxable income = ₹0 (after all deductions) | Tax = ₹0. Show green card: "You owe zero tax!" |
| Old regime taxable income exactly ₹5,00,000 | Tax = ₹12,500 (5% of ₹2.5L), Rebate = ₹12,500 → Net Tax = ₹0 |
| New regime taxable income exactly ₹12,00,000 | Tax = ₹60,000, Rebate = ₹60,000 → Net Tax = ₹0 |
| Age = 80+ with new regime | New regime has same slabs for 80+ as for everyone else. No enhanced exemption |
| Both regimes give equal tax | Show: "Both regimes are equal for you. Go with New Regime — it's simpler." |
| Negative GTI (unlikely but possible) | Floor at 0. Show "Your deductions exceed your income — worth verifying with a CA." |
| Professional tax input > ₹2,500 | Cap at ₹2,500 (legal maximum) |
| Senior citizen with no health insurance | Still allow 80D claim for actual medical expenses up to ₹50,000 (add option: "I don't have health insurance but I pay medical bills") |
| FD interest for senior citizen | Covered by 80TTB (max ₹1L total interest) — correctly handled in calculation |

---

## 10. Personalized Insights Engine

The insights engine analyses the user's inputs and generates a prioritised list of insights for the Results page.

```javascript
function generateInsights(inputs, oldResult, newResult) {
  const insights = [];

  // Insight: HRA impact
  if (oldResult.deductions.hraExemption > 0) {
    const taxSaved = oldResult.deductions.hraExemption * getMarginalRate(oldResult.taxableIncome, inputs.age, "old");
    insights.push({
      type: "HRA",
      icon: "🏠",
      title: "Your HRA Exemption",
      body: `You pay ₹${fmt(inputs.rentPaidAnnual)} in rent per year. Under the old regime, ₹${fmt(oldResult.deductions.hraExemption)} of this is tax-exempt. The new regime doesn't give any HRA benefit.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight: 80C impact
  if (oldResult.deductions.total80C > 0) {
    const taxSaved = oldResult.deductions.total80C * getMarginalRate(oldResult.taxableIncome, inputs.age, "old");
    insights.push({
      type: "80C",
      icon: "💰",
      title: `₹${fmt(oldResult.deductions.total80C)} in 80C Investments`,
      body: `Your investments in PF, LIC, ELSS etc. reduce your old regime taxable income by ₹${fmt(oldResult.deductions.total80C)}. In the new regime, none of these count as deductions.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight: 87A rebate new regime
  if (newResult.rebate87A > 0) {
    insights.push({
      type: "REBATE",
      icon: "🎁",
      title: "Section 87A Rebate (New Regime)",
      body: `Your taxable income of ₹${fmt(newResult.taxableIncome)} qualifies for the full Section 87A rebate under the new regime — meaning you'd pay zero tax before cess. This is a major advantage of the new regime this year.`,
      impact: newResult.rebate87A,
      regime: "new"
    });
  }

  // Insight: Home loan interest
  if (inputs.homeLoanInterest > 0 && inputs.homePropertyType === "self_occupied") {
    const deductionAmount = Math.min(inputs.homeLoanInterest, 200000);
    const taxSaved = deductionAmount * getMarginalRate(oldResult.taxableIncome, inputs.age, "old");
    insights.push({
      type: "HOME_LOAN",
      icon: "🏡",
      title: "Home Loan Interest Deduction",
      body: `You paid ₹${fmt(inputs.homeLoanInterest)} in home loan interest. The old regime allows up to ₹2,00,000 deduction on self-occupied property interest. The new regime offers nothing for self-occupied properties.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Insight: NPS 80CCD(1B)
  if (oldResult.deductions.deduction80CCD1B > 0) {
    const taxSaved = oldResult.deductions.deduction80CCD1B * getMarginalRate(oldResult.taxableIncome, inputs.age, "old");
    insights.push({
      type: "NPS",
      icon: "🧾",
      title: "NPS Extra Deduction (80CCD 1B)",
      body: `Your voluntary NPS contribution of ₹${fmt(inputs.nps80CCD1B)} gets you an extra ₹50,000 deduction (on top of 80C) under the old regime. This deduction doesn't exist in the new regime.`,
      impact: taxSaved,
      regime: "old"
    });
  }

  // Sort by impact (highest first)
  return insights.sort((a, b) => b.impact - a.impact);
}

function getMarginalRate(taxableIncome, age, regime) {
  // Return approximate marginal tax rate at that income level
  if (regime === "new") {
    if (taxableIncome <= 400000) return 0;
    if (taxableIncome <= 800000) return 0.05;
    if (taxableIncome <= 1200000) return 0.10;
    if (taxableIncome <= 1600000) return 0.15;
    if (taxableIncome <= 2000000) return 0.20;
    if (taxableIncome <= 2400000) return 0.25;
    return 0.30;
  } else {
    // old regime
    if (taxableIncome <= 250000) return 0;
    if (taxableIncome <= 500000) return 0.05;
    if (taxableIncome <= 1000000) return 0.20;
    return 0.30;
  }
}
```

---

## 11. UI Design Specification

### Color Palette

```css
/* Primary */
--color-bg:           #FFFFFF;
--color-bg-subtle:    #F8FAFC;
--color-bg-card:      #FFFFFF;
--color-border:       #E2E8F0;
--color-border-focus: #6366F1;

/* Text */
--color-text-primary:  #0F172A;
--color-text-secondary:#475569;
--color-text-muted:    #94A3B8;

/* Brand */
--color-brand:        #6366F1; /* Indigo */
--color-brand-hover:  #4F46E5;
--color-brand-light:  #EEF2FF;

/* Semantic */
--color-success:      #10B981;
--color-success-light:#ECFDF5;
--color-warning:      #F59E0B;
--color-warning-light:#FFFBEB;
--color-error:        #EF4444;
--color-error-light:  #FEF2F2;

/* Results */
--color-old-regime:   #3B82F6; /* Blue for old regime bars */
--color-new-regime:   #10B981; /* Green for new regime bars */
--color-winner-bg:    #ECFDF5; /* Light green for winning regime */
```

### Typography

```css
font-family: 'Inter', -apple-system, sans-serif;

/* Scale */
--text-xs:   0.75rem;   /* 12px */
--text-sm:   0.875rem;  /* 14px */
--text-base: 1rem;      /* 16px — body copy */
--text-lg:   1.125rem;  /* 18px */
--text-xl:   1.25rem;   /* 20px — step titles */
--text-2xl:  1.5rem;    /* 24px — section headers */
--text-3xl:  1.875rem;  /* 30px — hero numbers */
--text-4xl:  2.25rem;   /* 36px — main result number */
--text-5xl:  3rem;      /* 48px — landing page hero */
```

### Spacing
Use an 8px base grid. All spacing values multiples of 8.

### Shadows
```css
--shadow-sm:  0 1px 2px rgba(0,0,0,0.05);
--shadow-md:  0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -1px rgba(0,0,0,0.04);
--shadow-lg:  0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.04);
```

### Border Radius
```css
--radius-sm:  6px;
--radius-md:  10px;
--radius-lg:  16px;
--radius-xl:  24px;
--radius-full:9999px;
```

---

## 12. Component Library

### `<CurrencyInput />`
```
Props: value, onChange, placeholder, helperText, min, max, error
Behaviour:
- ₹ prefix displayed
- Auto-format with Indian number system (comma grouping: 1,00,000)
- On focus: remove formatting, show raw number
- On blur: apply formatting
- Error state: red border + error message below
```

### `<StepCard />`
```
Props: title, subtitle, children, stepNumber, totalSteps
Layout: Centred, max-width 580px, card with shadow-md
Includes: Progress dots at top, Back/Next nav at bottom
```

### `<ToggleCard />`
```
Props: label, description, value (yes/no), onChange, icon
A large clickable card that toggles between Yes/No
Selected: indigo border + light indigo background
```

### `<DeductionChecklist />`
```
Props: items[], onToggle, onAmountChange
Each item: toggle (Yes/No) + amount input that appears when Yes
Shows running total with progress bar vs limit
```

### `<TaxPreviewPanel />`
```
Props: oldRegimeResult, newRegimeResult, isComplete
Desktop: Fixed right panel, 40% width
Mobile: Sticky bottom bar
Updates with animated number transitions on every change
```

### `<SlabTable />`
```
Props: slabs[], regime, totalTax, rebate, cess
Renders slab-by-slab breakdown in a clean table
Highlights active slabs (where income falls)
```

### `<InsightCard />`
```
Props: icon, title, body, impact, regime
Shows the ₹ impact prominently in a green badge
Collapsible on mobile
```

### `<SuggestionCard />`
```
Props: icon, title, body, potentialSaving
Actionable card in a warm amber/yellow style
Shows "Potential saving: ₹X,XXX" in bold
```

### `<FAQAccordion />`
```
Props: items[{question, answer}]
Collapsed by default
Each item: click to expand/collapse
Label at top: "Common questions about this step ▼"
Positioned below the main step content with a divider
```

### `<ResultVerdict />`
```
Props: recommendation, savings, oldTax, newTax
Big green (or blue) card at top of results
Shows recommendation, savings, monthly equivalent
```

---

## 13. Validation Rules

### Global
- All amounts in Indian Rupees (₹), integers only (no decimals)
- Negative values not allowed anywhere
- Empty / unanswered required fields: block "Next" button, show red helper text

### Per Field

| Field | Required | Min | Max | Error Message |
|---|---|---|---|---|
| Monthly in-hand | Yes | 5,000 | 25,00,000 | "Please enter your monthly take-home salary" |
| Monthly PF | No | 0 | 15,000 | "PF deduction is usually under ₹15,000/month" |
| Monthly TDS | No | 0 | 2,00,000 | — |
| HRA received (monthly) | If HRA=yes | 1 | 5,00,000 | "Please enter your monthly HRA amount" |
| Basic salary (monthly) | If HRA=yes | 1 | 10,00,000 | "Please enter your basic salary" |
| Rent paid (monthly) | If renting=yes | 500 | 5,00,000 | "Please enter your monthly rent" |
| 80C investments | No | 0 | 1,50,000 | (auto-capped at 1.5L) |
| 80D self | No | 0 | 1,00,000 | — |
| 80D parents | No | 0 | 1,00,000 | — |
| Home loan interest | If home loan=yes | 1 | 50,00,000 | "Please enter your annual home loan interest" |
| Rental income | If let-out=yes | 1 | 50,00,000 | "Please enter your annual rental income" |
| NPS employer (monthly) | No | 0 | 1,00,000 | — |
| NPS self (annual) | No | 0 | 2,00,000 | — |
| Savings interest (annual) | No | 0 | 20,00,000 | — |
| FD interest (annual) | No | 0 | 20,00,000 | — |
| Professional tax (annual) | No | 0 | 2,500 | "Professional tax cannot exceed ₹2,500/year" |

### Cross-field Validations
- If HRA received > (basic salary × 0.50): Show warning "Your HRA seems very high relative to your basic salary. Please verify."
- If rent paid < (basic salary × 0.02): Show info "Your rent is less than 2% of your basic salary. HRA exemption may be very low."
- If total 80C > ₹1,50,000: Auto-cap and show "Capped at ₹1,50,000 — the maximum allowed."
- If NPS self > ₹50,000: Auto-cap at ₹50,000 for 80CCD(1B) and inform user.
- If NPS employer > (14% of basic annual): Auto-cap and show note.

---

## 14. State Management Schema

All state lives in a single `calculatorState` object:

```javascript
const initialState = {
  // Step 1
  age: null,                    // "below60" | "60to79" | "80plus"
  city: null,                   // "metro" | "nonmetro"
  
  // Step 2
  monthlyInhand: null,          // ₹ number
  hasPF: null,                  // boolean
  monthlyPF: 0,                 // ₹ number
  hasTDS: null,                 // boolean
  monthlyTDS: 0,                // ₹ number
  
  // Derived (computed from Step 2)
  // annualGross = (monthlyInhand + monthlyPF + monthlyTDS) * 12
  
  // Step 3
  hasHRA: null,                 // boolean
  monthlyHRAReceived: 0,        // ₹ number
  monthlyBasicSalary: 0,        // ₹ number (for HRA calc)
  isRenting: null,              // boolean
  monthlyRent: 0,               // ₹ number
  
  // Step 4 — 80C
  pf80C: 0,                     // Auto-filled: monthlyPF * 12
  licPremium: 0,                // ₹ annual
  ppfContribution: 0,           // ₹ annual
  elssInvestment: 0,            // ₹ annual
  nscInvestment: 0,             // ₹ annual
  taxSavingFD: 0,               // ₹ annual
  homeLoanPrincipal: 0,         // ₹ annual
  tuitionFees: 0,               // ₹ annual
  
  // Step 5 — 80D
  hasSelfHealthInsurance: null, // boolean
  selfInsurancePremium: 0,      // ₹ annual
  hasParentsInsurance: null,    // boolean
  parentsInsurancePremium: 0,   // ₹ annual
  parentsAreSenior: null,       // boolean
  
  // Step 6 — Home Loan
  hasHomeLoan: null,            // boolean
  homeLoanInterestAnnual: 0,    // ₹ annual
  homePropertyType: null,       // "self_occupied" | "let_out"
  rentalIncomeAnnual: 0,        // ₹ annual (if let_out)
  
  // Step 7 — NPS & Other
  employerNPSMonthly: 0,        // ₹ monthly employer NPS
  selfNPSAnnual: 0,             // ₹ annual self NPS (80CCD1B)
  hasInterestIncome: null,      // boolean
  savingsInterestAnnual: 0,     // ₹ annual
  fdInterestAnnual: 0,          // ₹ annual
  hasProfessionalTax: null,     // boolean
  professionalTaxAnnual: 0,     // ₹ annual (max 2500)
  
  // UI State
  currentStep: 1,
  completedSteps: [],
};
```

---

## 15. FAQ Content for Each Step

(This section has been fully authored within each step in Section 6 above. This is a reference index.)

| Step | Key FAQ Topics |
|---|---|
| 1 — Profile | Why age matters, metro city definition |
| 2 — Salary | CTC vs in-hand, PF explanation, TDS explanation |
| 3 — HRA | No HRA alternative (80GG), rent to parents, HRA + home loan, suburb vs metro |
| 4 — 80C | What is 80C, does it work in new regime, multiple LIC policies |
| 5 — 80D | Company group insurance, parents insurance, 60+ with no insurance |
| 6 — Home Loan | Finding interest amount, EMI breakdown, HRA + home loan together |
| 7 — NPS & Other | What is NPS, should I invest, professional tax by state, 80TTA vs 80TTB |

---

## Appendix A: Tax Logic Quick Reference

| Parameter | Old Regime | New Regime |
|---|---|---|
| Standard Deduction | ₹50,000 | ₹75,000 |
| HRA Exemption | ✅ Yes (Section 10(13A)) | ❌ No |
| Professional Tax | ✅ Deductible | ❌ No |
| 80C (max ₹1.5L) | ✅ Yes | ❌ No |
| 80CCD(1B) NPS (max ₹50K) | ✅ Yes | ❌ No |
| 80CCD(2) Employer NPS (max 14% basic) | ✅ Yes | ✅ Yes |
| 80D Health Insurance | ✅ Yes | ❌ No |
| Section 24(b) Home Loan — Self-occupied (max ₹2L) | ✅ Yes | ❌ No |
| Section 24(b) Home Loan — Let-out (no limit) | ✅ Yes | ✅ Yes |
| HP loss set-off against salary (max ₹2L) | ✅ Yes | ❌ No |
| 80TTA Savings Interest (max ₹10K, under 60) | ✅ Yes | ❌ No |
| 80TTB Interest for Senior Citizens (max ₹1L, FY25-26) | ✅ Yes | ❌ No |
| Section 87A Rebate | ₹12,500 if income ≤ ₹5L | ₹60,000 if income ≤ ₹12L |
| Marginal Relief | No | Yes (for income just above ₹12L) |
| Basic Exemption (below 60) | ₹2,50,000 | ₹4,00,000 |
| Basic Exemption (60–79, Senior) | ₹3,00,000 | ₹4,00,000 (same as others) |
| Basic Exemption (80+, Super Senior) | ₹5,00,000 | ₹4,00,000 (same as others) |
| Health & Education Cess | 4% | 4% |
| Default Regime (from FY 2023-24) | Opt-in | Default (automatic) |

---

## Appendix B: Old Regime Slabs Summary

**Below 60:**
| Income | Rate |
|---|---|
| Up to ₹2,50,000 | Nil |
| ₹2,50,001 – ₹5,00,000 | 5% |
| ₹5,00,001 – ₹10,00,000 | 20% |
| Above ₹10,00,000 | 30% |

**Senior Citizens (60–79):**
| Income | Rate |
|---|---|
| Up to ₹3,00,000 | Nil |
| ₹3,00,001 – ₹5,00,000 | 5% |
| ₹5,00,001 – ₹10,00,000 | 20% |
| Above ₹10,00,000 | 30% |

**Super Senior Citizens (80+):**
| Income | Rate |
|---|---|
| Up to ₹5,00,000 | Nil |
| ₹5,00,001 – ₹10,00,000 | 20% |
| Above ₹10,00,000 | 30% |

---

## Appendix C: New Regime Slabs Summary (All Ages, FY 2025-26)

| Income | Rate |
|---|---|
| Up to ₹4,00,000 | Nil |
| ₹4,00,001 – ₹8,00,000 | 5% |
| ₹8,00,001 – ₹12,00,000 | 10% |
| ₹12,00,001 – ₹16,00,000 | 15% |
| ₹16,00,001 – ₹20,00,000 | 20% |
| ₹20,00,001 – ₹24,00,000 | 25% |
| Above ₹24,00,000 | 30% |

*Section 87A rebate makes effective tax zero for income up to ₹12 lakh (salaried with ₹75K standard deduction → zero tax up to ₹12.75L gross salary).*

---

## Appendix D: Worked Example — Full Calculation

**Profile:**
- Age: Below 60
- City: Bangalore (Non-metro)
- Monthly in-hand: ₹85,000
- Monthly PF: ₹2,400
- Monthly TDS: ₹8,000
- Has HRA: Yes, ₹20,000/month
- Basic salary: ₹45,000/month
- Monthly rent: ₹18,000 (Non-metro)
- 80C: PF ₹28,800 + ELSS ₹60,000 + LIC ₹30,000 = ₹1,18,800
- Health Insurance Self: ₹18,000/year
- Health Insurance Parents (senior): ₹42,000/year
- Home Loan Interest: ₹1,40,000/year (self-occupied)
- NPS self (80CCD1B): ₹30,000/year
- Savings Interest: ₹8,000/year
- Professional Tax: ₹2,400/year

**Gross Salary Derivation:**
- Monthly gross = 85,000 + 2,400 + 8,000 = ₹95,400
- Annual gross = 95,400 × 12 = **₹11,44,800**
- Basic annual = 45,000 × 12 = ₹5,40,000
- HRA received annual = 20,000 × 12 = ₹2,40,000
- Rent paid annual = 18,000 × 12 = ₹2,16,000

**Old Regime:**

| Item | Amount |
|---|---|
| Annual Gross Salary | ₹11,44,800 |
| − Standard Deduction | −₹50,000 |
| HRA Exemption calc: min(₹2,40,000 ; ₹2,16,000−₹54,000=₹1,62,000 ; 40%×₹5,40,000=₹2,16,000) = ₹1,62,000 | −₹1,62,000 |
| − Professional Tax | −₹2,400 |
| **Salary Income** | **₹9,30,400** |
| Home Loan Interest (self-occupied, cap ₹2L) | −₹1,40,000 |
| Savings Interest | +₹8,000 |
| **Gross Total Income** | **₹7,98,400** |
| 80C (₹1,18,800 < ₹1,50,000 limit) | −₹1,18,800 |
| 80D Self (₹18,000 < ₹25,000 limit) | −₹18,000 |
| 80D Parents Senior (₹42,000 < ₹50,000 limit) | −₹42,000 |
| 80CCD(1B) NPS | −₹30,000 |
| 80TTA Savings Interest (min ₹8,000, ₹10,000) | −₹8,000 |
| **Taxable Income** | **₹4,81,600** |
| Tax on ₹4,81,600 (below 60) | |
| ₹2,50,001–₹4,81,600 @ 5% | ₹11,580 |
| Section 87A Rebate (income ≤ ₹5L → rebate up to ₹12,500) | −₹11,580 |
| Tax after rebate | ₹0 |
| Cess (4%) | ₹0 |
| **Total Old Regime Tax** | **₹0** |

**New Regime:**

| Item | Amount |
|---|---|
| Annual Gross Salary | ₹11,44,800 |
| − Standard Deduction | −₹75,000 |
| **Taxable Income** | **₹10,69,800** |
| Tax on ₹10,69,800: | |
| ₹4,00,001–₹8,00,000 @ 5% = ₹20,000 | |
| ₹8,00,001–₹10,69,800 @ 10% = ₹26,980 | |
| Tax before rebate | ₹46,980 |
| Section 87A Rebate (income ≤ ₹12L → rebate up to ₹60,000; here rebate = min(₹46,980, ₹60,000)) | −₹46,980 |
| Tax after rebate | ₹0 |
| Cess | ₹0 |
| **Total New Regime Tax** | **₹0** |

**Result:** Both regimes = ₹0 tax! Both equal. Recommend New Regime (simpler).

This example shows a key insight: Both regimes can yield zero tax at moderate income levels with deductions — but the PATH is very different and diverges at higher incomes.

---

*End of PRD — FocusTax v1.0*  
*All figures based on Finance Act 2025, applicable for FY 2025-26 (AY 2026-27)*  
*Last updated: May 2026*
