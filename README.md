# DocView — Fixed Document Viewer

## What was fixed

| # | File | Fix |
|---|------|-----|
| 1 | `viewers.tsx` | `TextViewer` now fetches remote URLs (MinIO/S3) via `useEffect` + `fetch()` |
| 2 | `viewers.tsx` | Loading spinner + error state with fallback "Open in new tab" link |
| 3 | `viewers.tsx` | `CSVViewer` also fetches remote CSV URLs |
| 4 | `page.tsx` | `processFiles` uses `URL.createObjectURL()` for PDF/image/video (not broken `readAsDataURL`) |
| 5 | `page.tsx` | `getFileType` now uses `getBasename()` so full MinIO URLs parse correctly |
| 6 | `page.tsx` | `addRemoteDocument(url)` helper for programmatically adding MinIO URLs |
| 7 | `sample-documents.ts` | Default selected file changed from CORS-blocked PDF → `readme.txt` |
| 8 | `layout.tsx` | Removed `@vercel/analytics` (breaks local `next build`) |

## MinIO CORS — required one-time setup

Your MinIO bucket must allow GET requests from the browser. Run this once:

```bash
# Install mc (MinIO client) if not already
# Then set CORS on your bucket:
mc alias set myminio https://minio-iogk40c88sgcw8kskg8ssws4.72.60.234.126.sslip.io ACCESS_KEY SECRET_KEY

# Create cors.json
cat > /tmp/cors.json << 'EOF'
[{
  "AllowedOrigins": ["*"],
  "AllowedMethods": ["GET", "HEAD"],
  "AllowedHeaders": ["*"],
  "ExposeHeaders": ["Content-Length", "Content-Type"]
}]
EOF

mc anonymous set-cors /tmp/cors.json myminio/morrappz
```

Or via MinIO Console UI:
1. Open MinIO Console → Buckets → `morrappz`
2. Click **Access Rules** or **CORS**
3. Add rule: Origin `*`, Methods `GET HEAD`

## Build & Run

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Steps

```bash
# 1. Unzip the repo
unzip docview-fixed.zip
cd docview-fixed

# 2. Install dependencies
pnpm install
# or: npm install

# 3. Run development server
pnpm dev
# or: npm run dev

# App runs at http://localhost:3000

# 4. Production build (optional)
pnpm build
pnpm start
```

### First thing to test

Once running, open http://localhost:3000 and paste your MinIO URL into the browser console:

```js
// Open DevTools console and run:
// (This is for testing — you can wire this to a UI input later)
```

Or add your MinIO file to `lib/sample-documents.ts`:

```ts
{
  id: "minio-1",
  name: "report (2).txt",
  type: "text",
  size: "Remote",
  url: "https://minio-iogk40c88sgcw8kskg8ssws4.72.60.234.126.sslip.io/morrappz/875555/fileupload/1776086891745-report%20(2).txt",
}
```

The `TextViewer` will automatically `fetch()` it and render the content.

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| Still white on MinIO file | CORS not set on bucket | Do the MinIO CORS step above |
| `Failed to load: HTTP 403` | Bucket is private | Make object public or add presigned URL support |
| PDF shows blank | Browser blocks mixed content | Serve app over HTTPS or use same-origin PDF URL |
| `Module not found: @vercel/analytics` | Old layout.tsx | Already fixed in this version |
