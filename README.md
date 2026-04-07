# IBM-Cognos-Analytics

# KnowledgeHub Library — IBM Cognos Analytics
### Case Study · AdroIT Technologies × IBM

A fully interactive web application for the KnowledgeHub Library IBM Cognos Analytics Case Study — covering Book Circulation Reporting, Overdue Management, Member Behaviour Exploration, Operations Dashboard, and a 6-Scene Story.

---

## 🚀 Live Demo

Deploy instantly on GitHub Pages — see instructions below.

---

## 📋 Features

| Module | Question | Topic |
|--------|----------|-------|
| **Reporting** | Q1 | Book Circulation Report by Genre & Branch with conditional styling |
| **Reporting** | Q2 | Overdue Members Report — Outstanding Fine calculation, branch summary footer |
| **Reporting** | Q3 | Format Distribution Visualization — Bar/Pie switcher, Member Type & Month filters |
| **Exploration** | Q4 | Age Group borrowing, Login Frequency correlation, Membership Type overdue rates |
| **Dashboard** | Q5 | KPI tiles, Fine by Genre bar, Monthly trend line, Format pie, 30-day Overdue alert table |
| **Story Making** | Q6 | 6-Scene Cognos Story — Network Overview to Recommendations |

---

## 🗂️ File Structure

```
knowledgehub/
├── index.html   # All HTML sections, semantic structure
├── style.css    # Editorial sage-green & cream library theme
├── app.js       # Chart.js charts, table logic, dashboard filters, story engine
└── README.md    # This file
```

---

## 🛠️ Technologies Used

- **HTML5 / CSS3 / Vanilla JavaScript** — zero build tools required
- **Chart.js 4.4** — Bar, Line, Doughnut, Scatter charts
- **Google Fonts** — Cormorant Garamond · Syne · Fira Code

---

## 📦 Deploy to GitHub Pages

### Option 1 — GUI Upload (Easiest)

1. Create a new GitHub repository (e.g. `knowledgehub-analytics`)
2. Click **Add file → Upload files**
3. Upload `index.html`, `style.css`, `app.js`, `README.md`
4. Commit to `main` branch
5. Go to **Settings → Pages → Source: main / root → Save**
6. Live at: `https://<your-username>.github.io/knowledgehub-analytics/`

### Option 2 — Git CLI

```bash
git init
git add .
git commit -m "KnowledgeHub IBM Cognos Analytics"
git branch -M main
git remote add origin https://github.com/<username>/knowledgehub-analytics.git
git push -u origin main
# Then enable GitHub Pages in repo Settings → Pages
```

---

## 🎨 Design Theme

| Element | Choice |
|---------|--------|
| **Theme** | Editorial Sage-Green × Warm Cream × Deep Forest |
| **Display Font** | Cormorant Garamond (elegant serif) |
| **Body Font** | Syne (geometric sans-serif) |
| **Mono Font** | Fira Code (data labels & tags) |
| **Primary Color** | Deep Forest Green `#2d5a3d` |
| **Accent** | Antique Gold `#b8860b` |
| **Warning** | Terracotta `#c9541a` |

### Conditional Styling Rules

| Condition | Style |
|-----------|-------|
| Overdue Count > 50 | 🔴 Red Bold |
| Overdue Count 20–50 | 🟡 Amber Bold |
| Overdue Count < 20 | 🟢 Green Bold |
| Days Overdue > 30 + Unpaid | 🔴 Red Bold row highlight |
| Format Issues < 20/month | 🟡 Amber bar highlight |

---

## 📊 Simulated Dataset

- **Branches**: Chennai, Mumbai, Delhi, Bengaluru, Hyderabad, Kolkata
- **Genres**: Fiction, Science, Self-Help, Children, History
- **Formats**: Physical, Digital, Audio
- **Member Types**: Premium, Standard, Student, Guest
- **Age Groups**: <18, 18–24, 25–35, 36–50, 51–65, 65+

---

## 📝 Case Study Q&A Summary

| # | Module | Answer Approach |
|---|--------|-----------------|
| Q1 | Reporting | Grouped table + Conditional styling + Branch/Genre prompt filters + Chart |
| Q2 | Reporting | Calculated Outstanding Fine column + Red Bold for >30 days unpaid + Branch footer summary |
| Q3 | Reporting | Visualize prompt with Bar/Pie toggle + Member Type & Month filters + Amber annotation |
| Q4 | Exploration | Scatter (login vs books) + Bar (age group) + Doughnut (membership overdue) + annotated findings |
| Q5 | Dashboard | KPI tiles + 3 charts + Alert table + Branch & Month filter buttons |
| Q6 | Story Making | 6 animated scenes with metrics — Overview → Circulation → Genres → Fines → Digital → Recommendations |

---

*No backend required. 100% static. Works on any static hosting: GitHub Pages, Netlify, Vercel.*

---

**AdroIT Technologies × IBM Cognos Analytics**
