# Vercel & Neon PostgreSQL Setup Guide

## 1. Create Neon PostgreSQL Database

1. Go to [https://neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy your connection string (looks like: `postgres://user:password@project.region.neon.tech/database`)
4. Save this for the next step

## 2. Deploy to Vercel

1. Push your code to GitHub
2. Go to [https://vercel.com](https://vercel.com) and sign up
3. Create a new project from your GitHub repo
4. In the "Environment Variables" section, add:
   - **Name**: `DATABASE_URL`
   - **Value**: Your Neon connection string from step 1

5. Click "Deploy"

## 3. Verify Everything Works

After deployment:

1. Go to your Vercel domain (e.g., `yourapp.vercel.app`)
2. Navigate to the admin page and create a test listing
3. Check that it appears on the homepage
4. The database should automatically sync across all devices

## 4. Troubleshooting

- **API endpoints not found**: Make sure the `/api` folder exists at the project root
- **Database connection errors**: Verify DATABASE_URL environment variable is set in Vercel
- **Neon connection timeouts**: Check that your Neon database is not in a paused state
- **CORS errors**: The API functions have CORS headers configured

## Environment Variables

Create a `.env.local` file for local development:

```
DATABASE_URL=postgres://user:password@localhost/products
```

## Local Testing with Neon

To test locally with your Neon database:

```bash
npm install
export DATABASE_URL="your-neon-connection-string"
npm start
```

The Express server will use the DATABASE_URL environment variable to connect to Neon.
