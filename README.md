# 🎬 StudioSpace

### Curated Creative Workspaces, Booked by the Hour.

StudioSpace is a peer-to-peer creative studio rental marketplace where creators and production teams can discover photography lofts, film stages, and podcast rooms, book spaces by the hour, and manage studio listings from a unified dashboard.

<p align="center">
  <a href="https://studiospace-marketplace-mu.vercel.app/"><strong>🌐 Live Application</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/delusionalSpringTail/server-studio-space"><strong>⚙️ Backend Repository</strong></a>
  &nbsp;·&nbsp;
  <a href="https://server-studio-space.vercel.app/"><strong>🔗 API Server</strong></a>
</p>

---

## ✨ Features

- **Discover Studios** — Browse curated photo studios, film stages, daylight lofts, and podcast rooms with instant hourly rates and capacity details.
- **Studio Details & Live Preview** — Explore high-resolution image galleries, equipment and amenity checklists, security deposit breakdowns, and house specs.
- **Secure Authentication & JWT** — Register and sign in using email/password or Google OAuth, powered by Better Auth with JWT-authenticated API requests.
- **Host Listing Management** — Publish new spaces with live card previews, edit existing studio details, and remove listings from your dashboard.
- **Multi-Image Upload** — Upload up to 3 local studio photos hosted via ImgBB or attach direct image URLs.
- **Hourly Booking System** — Reserve studio sessions by date, start time, and duration, with upcoming/past filters and one-click booking cancellation.
- **Dashboard Overview** — Track total listed studios, average hourly rates, combined guest capacity, and instant-book availability at a glance.

## 🛠️ Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,nodejs,express,mongodb,git,vercel&perline=5" alt="Technology stack icons" />
</p>

**Additional tools and libraries:**

- **Better Auth (with JWT)** — Session and token-based authentication
- **shadcn/ui & Lucide Icons** — Accessible, responsive UI components
- **React Hot Toast** — Real-time action notifications
- **ImgBB API** — Hosted studio image uploads

## 🚀 Getting Started

Follow these steps to run the client locally.

### Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB connection
- Running StudioSpace Express API

### 1. Clone the repository

```bash
git clone [https://github.com/delusionalSpringTail/studiospace-marketplace.git](https://github.com/delusionalSpringTail/studiospace-marketplace.git)
cd studiospace-marketplace
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_strong_random_secret
BETTER_AUTH_URL=http://localhost:3000

NEXT_PUBLIC_API_URL=http://localhost:8000

NEXT_PUBLIC_IMGBB_API_URL=[https://api.imgbb.com/1/upload](https://api.imgbb.com/1/upload)
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Google OAuth credentials are optional. Google sign-in requires valid provider credentials and matching callback URLs.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Important:** The Express backend runs separately. Clone and configure the [StudioSpace Server](https://github.com/delusionalSpringTail/server-studio-space) repository, then start it on port `8000`.

## ⚙️ Environment Variables

### Client — `.env.local`

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string used by Better Auth |
| `BETTER_AUTH_SECRET` | Yes | Secret key used for session and JWT signing |
| `BETTER_AUTH_URL` | Yes | Canonical Next.js application origin |
| `NEXT_PUBLIC_API_URL` | No | Express API origin; defaults to `http://localhost:8000` |
| `NEXT_PUBLIC_IMGBB_API_URL` | Yes | ImgBB upload endpoint (`https://api.imgbb.com/1/upload`) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | Yes | ImgBB API key for uploading studio photos |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth client secret |

### Backend — `server-studio-space/.env`

The Express backend requires its own environment configuration (such as `MONGODB_URI`, `CLIENT_URL`, and `BETTER_AUTH_URL`). Refer to the [server repository](https://github.com/delusionalSpringTail/server-studio-space) for backend setup details.

**Security note:** Never commit `.env` or `.env.local` files or expose private server secrets with the `NEXT_PUBLIC_` prefix.

## 🔐 Google OAuth Setup

To enable Google sign-in:

1. Create OAuth 2.0 credentials in the Google Cloud Console.
2. Configure the authorized redirect URI:

   ```text
   http://localhost:3000/api/auth/callback/google
   ```

3. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `.env.local`.
4. For production deployment, add your Vercel callback URL (`https://studiospace-marketplace-mu.vercel.app/api/auth/callback/google`) to the authorized redirect URIs.

## 📦 Build

Create a production build:

```bash
npm run build
```

Start the production server locally:

```bash
npm start
```

## 🌍 Deployment

Both the StudioSpace client and Express API are deployed on Vercel:

| Service | Deployment |
|---|---|
| Client | [studiospace-marketplace-mu.vercel.app](https://studiospace-marketplace-mu.vercel.app/) |
| Backend API | [server-studio-space.vercel.app](https://server-studio-space.vercel.app/) |

Ensure all environment variables, MongoDB network access, `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, and Google OAuth redirect URIs are updated to match your production domains.

## 📁 Project Repositories

- **Frontend:** [delusionalSpringTail/studiospace-marketplace](https://github.com/delusionalSpringTail/studiospace-marketplace)
- **Backend:** [delusionalSpringTail/server-studio-space](https://github.com/delusionalSpringTail/server-studio-space)

---

<p align="center">
  <strong>Built with 🎬 for creators, photographers, and studio hosts.</strong>
</p>