# TODO.md — BizPulse AI Enhancements (Business Categorization + OCR Scanner)

## Step 0: Repo-safe prep
- [x] Gather existing architecture context (dashboard routing, analytics aggregator, sidebar)

## Step 1: Prisma schema extension (scanner-only models)
- [ ] Add models:
  - [ ] UploadedDocument
  - [ ] ParsedInvoice
  - [ ] OCRValidation
  - [ ] ProcessingLog
- [ ] Add enums for statuses/types/outcomes

## Step 2: Business Categorization Engine
- [x] Create `src/lib/business-categories/` modules:
  - [x] restaurant.ts
  - [x] retail.ts
  - [x] pharmacy.ts
  - [x] salon.ts
  - [x] service.ts
  - [x] index.ts (engine selector)


## Step 3: OCR scanning pipeline services (isolated)
- [ ] Create `src/services/ocr/ocr.types.ts`
- [ ] Create isolated services:
  - [ ] upload.service.ts
  - [ ] parse.service.ts
  - [ ] validation.service.ts
  - [ ] duplicate-check.service.ts
  - [ ] categorizer.service.ts

## Step 4: Scanner backend API routes
- [ ] Add `src/app/api/ocr/*`:
  - [ ] upload endpoint
  - [ ] queue/status endpoint
  - [ ] review payload endpoint
  - [ ] approve endpoint

## Step 5: Scanner UI module + navigation
- [ ] Add sidebar link to `/dashboard/scanner`
- [ ] Create `src/app/(dashboard)/dashboard/scanner/page.tsx`
  - [ ] Upload tab (drag-and-drop)
  - [ ] Processing Queue (progress)
  - [ ] Review & Approval (preview + confidence)
  - [ ] Scan History
  - [ ] Validation Errors

## Step 6: Quality gates
- [ ] `npm run db:migrate` (or db:push)
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Smoke test: upload → review → approve → history

