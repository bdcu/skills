# BDCU

English | [Tiếng Việt](README.vi.md)

BDCU is the home of a community on the web: its website, events, posts, courses, forms, email and members. This plugin lets your AI assistant work in your BDCU community. It connects the assistant to BDCU at https://mcp.bdcu.vn and adds skills that tell it how to plan and write content with you, step by step.

## What you can do

- Build a landing page, an event page or the home page of your community website.
- Create, price and schedule events, with registration options and places.
- Write and schedule posts and event recaps.
- Design and price courses, coaching packages and digital products.
- Build forms, surveys and sign-ups, with or without a charge.
- Write and send campaign emails, and set up automations such as a welcome or a reminder.
- Set up membership tiers, the community profile and its spaces.

## Install

For Claude Code. The plugin includes the connector.

```
claude plugin marketplace add bdcu/skills
claude plugin install bdcu@bdcu
```

## Update

Refresh the marketplace, then update the plugin. Restart Claude Code so the new skills and connector load.

```
claude plugin marketplace update bdcu
claude plugin update bdcu@bdcu
```

## Check the version and remove

Check the installed version:

```
claude plugin list
```

Remove the plugin:

```
claude plugin uninstall bdcu@bdcu
```

## Other agents

Copy the folders of `skills/` to where your agent reads skills (`.agents/skills`, `.cursor/skills`, `.github/skills` or `~/.gemini/skills`), then add the connector at https://mcp.bdcu.vn. The skills follow the open standard at agentskills.io.

Commands to add the connector:

Claude Code (without the plugin):

```
claude mcp add --transport http bdcu https://mcp.bdcu.vn --scope user
```

Codex (add, then sign in):

```
codex mcp add bdcu --url https://mcp.bdcu.vn
codex mcp login bdcu
```

Gemini CLI:

```
gemini mcp add --transport http bdcu https://mcp.bdcu.vn
```

## How it works

Sign in to BDCU the first time the assistant connects, then choose the community to work in. The assistant reads that community's data and saves drafts. Your website changes for the public only when you press Publish in the website builder.

It asks you before anything goes public, is sent to members, turns on an automation or touches money. It uses only real data from your community and does not invent prices, names or testimonials. What members and visitors read is written in Vietnamese.

You can disconnect at any time in your BDCU account.

## What stays in the BDCU Portal

Members and roles, payment accounts, finance, your plan, your domain, file uploads and deleting content are done by you in the BDCU Portal. The assistant tells you where.

## Skills

- bdcu-automation: Set up a BDCU automation: pick a template, write the email, and turn it on only after the person agrees. Use for reminders, thank-yous and welcomes sent by the system.
- bdcu-club-setup: Create a BDCU community or set up its profile, links, look, spaces and post categories. Reads settings first and asks before changing the name, type or an address. Use to set up or fix a community.
- bdcu-common-rules: General rules for any BDCU task that creates or edits community content: real data only, ask once, drafts only, end with a next step. Use together with the task skill.
- bdcu-email-campaign: Write and send a BDCU campaign email: choose the audience, write it, send a test, and send only after the person agrees to the real number of recipients. Use for newsletters and announcements.
- bdcu-event-writing: Build, price and publish a BDCU event: facts, description, registration options with prices, structure review. Goes public only after the person agrees. Use to create or change an event.
- bdcu-form-writing: Build and put online a BDCU form: design the questions, any charge, review the structure, publish only after the person agrees. Use for forms, surveys, sign-ups and event registration forms.
- bdcu-landing-page: Create or rebuild a BDCU landing, event or home page in HTML: brief, messaging, rubric, chat preview, import as a draft. Use for pages that get people to register or join. Drafts only.
- bdcu-membership: Set up BDCU membership tiers: price, terms and benefits, put on sale or archive. Never invents a price and asks before a tier goes on sale. Use to create or change a tier.
- bdcu-post-writing: Write, edit, schedule and publish a BDCU post: recap, how-to or announcement. Real facts, category, stock pictures, structure review; publishes only after the person agrees.
- bdcu-product-writing: Design, price and open for sale a BDCU course, coach package or digital product. Saves, reviews the structure, discusses price, opens the sale only after the person agrees.
- bdcu-vietnamese-writing: Write Vietnamese content for a BDCU community: plain standard Vietnamese, short sentences, benefits first, fixed BDCU terms. Use for pages, posts, event text and button labels.

## Links

- Setup guide: https://docs.bdcu.vn/docs/ai-connect/setup
- Support: hello@bdcu.vn or https://bdcu.vn/contact
- Privacy policy: https://bdcu.vn/privacy
- Terms of service: https://bdcu.vn/terms
