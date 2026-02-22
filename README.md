# 📈 Business Growth Command Center

SaaS skeleton — Next.js 14 App Router, TypeScript, Tailwind CSS, RTL Hebrew.

## 🚀 הרצה מקומית

```bash
npm install
npm run dev
```

פתח את http://localhost:3000 — תועבר אוטומטית ל-/auth/login.

## 🔑 התחברות

- אימייל: `admin@demo.co.il`  
- סיסמה: כל סיסמה (auth מדומה)

## 📁 מבנה הפרויקט

```
app/
├── auth/login/page.tsx       # דף התחברות
├── app/
│   ├── layout.tsx            # Shell (Sidebar + Topbar + AuthGuard)
│   ├── dashboard/page.tsx    # KPIs, גרפים, פעולות AI
│   ├── projects/page.tsx     # ניהול פרויקטים + modal
│   ├── integrations/page.tsx # GSC + GA4 + סנכרון
│   ├── leads/page.tsx        # ניהול לידים
│   ├── reports/page.tsx      # דוחות
│   └── billing/page.tsx      # תוכניות + חשבוניות
components/
├── AuthGuard.tsx             # client-side auth guard
├── Sidebar.tsx
└── Topbar.tsx
lib/
├── auth.ts                   # localStorage auth helpers
├── theme.ts                  # dark/light theme helpers
├── store.tsx                 # React Context global state
└── mockData.ts               # כל ה-mock data
```

## 🎨 Design Tokens

מוגדרים ב-`app/globals.css` כ-CSS variables:

| Token | Dark | Light |
|-------|------|-------|
| `--bg-primary` | #0F172A | #F8FAFC |
| `--bg-card` | #1E293B | #FFFFFF |
| `--info` | #3B82F6 | #2563EB |
| `--ai-accent` | #8B5CF6 | #7C3AED |
| ... | ... | ... |

## 📦 Deploy ל-Vercel

```bash
npm run build   # וודא שאין שגיאות
# העלה ל-GitHub ← חבר ל-Vercel ← Deploy
```

## 🔮 השלבים הבאים

- [ ] חיבור Supabase / Prisma לDB אמיתי
- [ ] Google OAuth (NextAuth.js)
- [ ] Google Search Console API אמיתי
- [ ] GA4 Data API
- [ ] Stripe Billing
- [ ] Recharts charts אמיתיים
