# 🧩 ASD Learning Dashboard

A calm, personalized learning web app for children with Autism Spectrum Disorder (ASD) and Intellectual Disability (ID), with a progress dashboard for parents and teachers.

🔗 **Live demo:** [https://asd-dashboard-two.vercel.app](https://asd-dashboard-two.vercel.app)

> ⚠️ This is a learning-support tool. It is not a medical or diagnostic tool.

## Screenshots

### Home
<img src="https://github.com/user-attachments/assets/ccb0c161-76e9-40f2-93ff-e99d6730f230" width="700" alt="Home screen" />

### Talk board
<img src="https://github.com/user-attachments/assets/6a762673-f49f-4ab1-ad27-720931b8d1ec" width="700" alt="Talk board with sentence strip" />

### Parent dashboard
<img src="https://github.com/user-attachments/assets/ffcc9b9c-0e12-4c27-82f9-3ba8cd7eaaa3" width="700" alt="Progress dashboard" />

### Child profiles
<img src="https://github.com/user-attachments/assets/d12ccbbc-bd43-4a75-9075-52170949920b" width="700" alt="Child profiles and settings" />

## Why this project

Many children with ASD need predictable routines, picture-based communication, and calm interfaces. Most apps are too fast or flashy, and parents and teachers cannot easily see progress. This app addresses both.

## Features

**For the child**
- **Match game:** match pictures to words, with difficulty levels (2, 3 or 4 options)
- **My Day:** picture-based visual schedule with a clear "Next:" prompt
- **Talk board (AAC style):** tap picture cards to build a sentence, then speak it using text-to-speech
- Positive-only feedback, no flashing, no sudden sounds, and a stable layout

**For parents and teachers**
- Email/password login (Firebase Authentication) with protected routes
- Multiple child profiles, each with their own difficulty and enabled modules
- Dashboard with games played, average accuracy, stars, and an accuracy chart per child

## Design principles

- Soft pastel palette and large touch targets
- One task per screen and the same layout everywhere
- Pictures together with words
- Keyboard focus outlines and `aria-live` updates for accessibility

## Tech stack

React, Vite, React Router, Context API, Firebase Authentication, Cloud Firestore, Recharts, Web Speech API, Vercel

## Security and privacy

- Firestore rules allow each user to read and write only their own data (`users/{uid}/...`)
- Children are stored by nickname only. Do not enter real names or personal data in the demo.

## Run locally

```bash
git clone https://github.com/saloniagalawe2006-boop/asd-dashboard.git
cd asd-dashboard
npm install
```

Create a `.env` file with your Firebase config:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

```bash
npm run dev
```

## Roadmap

- Parent PIN lock for the dashboard
- Emotions module and richer analytics
- Pictogram images, PWA/offline mode
- Tests and CI
