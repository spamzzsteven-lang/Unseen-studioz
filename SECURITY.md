# Security Policy

## Private By Default
Nothing goes public unless explicitly approved by the owner.

## Layer Security
A private GitHub repository protects source code only.
It does not automatically make a deployed app or database private.
Each layer is secured separately:

1. Repository: private, authorised collaborators only
2. App: login required, no public signup
3. Database: Supabase Row Level Security enabled, private storage buckets
4. Backend: authentication required on every API route
5. Secrets: API keys in environment variables only, never in code
6. Sharing: no public link, website, or app store release without approval

## Secrets Rule
- Never commit .env files
- Never share API keys in screenshots or chat
- Rotate any key that is exposedz
