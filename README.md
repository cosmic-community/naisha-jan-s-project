# Cold Email Generator

![App Preview](https://imgix.cosmicjs.com/f06543b0-46d6-11f1-ba14-abfa6eebf8a3-autopilot-photo-1517245386807-bb43f82c33c4-1777802439473.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern Next.js application for managing cold email templates, campaigns, and generated emails powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 📧 Browse email templates with tones and use cases
- 🎯 Manage cold outreach campaigns
- ✍️ Track generated personalized emails
- 🎨 Beautiful, responsive design with Tailwind CSS
- ⚡ Fast server-side rendering with Next.js 15
- 📱 Mobile-friendly interface

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f71c68c27d356ff50059d0&clone_repository=69f71d5bc27d356ff5005a01)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: cold email generator"

### Code Generation Prompt

> Build a Next.js application for a website called "naisha jan's Project". The content is managed in Cosmic CMS with the following object types: email-templates, campaigns, generated-emails. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: cold email generator

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic SDK** - Content management
- **Bun** - Package manager and runtime

## Getting Started

### Prerequisites

- Bun installed
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all email templates
const { objects: templates } = await cosmic.objects
  .find({ type: 'email-templates' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch campaigns with related templates
const { objects: campaigns } = await cosmic.objects
  .find({ type: 'campaigns' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three content types:
- **email-templates**: Reusable templates with tone and use case
- **campaigns**: Outreach campaigns with goals and audience
- **generated-emails**: Personalized emails with recipient info

## Deployment Options

Deploy to Vercel or Netlify. Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.
<!-- README_END -->