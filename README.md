# BitLinks

BitLinks is a URL shortener built with Next.js, React, Tailwind CSS, and MongoDB. Create a short link with a custom name, then share it to redirect visitors to the original destination.

## Features

- Create short links using a custom short name.
- Validate the destination URL and report missing or duplicate values.
- Copy the generated link to the clipboard.
- Redirect short-link visits to their saved destination.
- Responsive interface for desktop and mobile screens.

## Requirements

- Node.js 20.19 or later.
- npm.
- A MongoDB instance, local or hosted.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and set your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://localhost:27017
   ```

   Replace the example value with your MongoDB connection URI if using a hosted database. Keep this value private and do not commit `.env.local`.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Usage

Visit `/shorten`, enter a full destination URL (for example, `https://example.com/page`) and a short name (for example, `docs`), then select **Generate link**. The resulting URL will look like `http://localhost:3000/docs`.

When that short URL is opened, BitLinks looks up the short name in MongoDB and redirects to its destination. Link records are stored in the `bitlinks` database, in the `url` collection, with `url` and `shorturl` fields.

## API

### `POST /api/generate`

Creates a short link.

Request body:

```json
{
  "url": "https://example.com/page",
  "shorturl": "docs"
}
```

The endpoint returns a success response when the link is stored. Invalid JSON, missing fields, or an invalid destination URL return `400`; an already-used short name returns `409`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server. |
| `npm run lint` | Run ESLint. |