# BDCU skills and connector (version 0.1.0)

Skills and the connector that let an AI assistant work in a BDCU community: website, events, posts, courses, forms, email and members.

## Claude Code

```
claude plugin marketplace add bdcu/skills
claude plugin install bdcu@bdcu
```

## Other agents

Copy the folders of `skills/` to where your agent reads skills (`.agents/skills`, `.cursor/skills`, `.github/skills` or `~/.gemini/skills`), then add the connector at https://mcp.bdcu.vn/mcp. The skills follow the open standard at agentskills.io.

Privacy policy: https://bdcu.vn/privacy. Licence: Apache-2.0.
