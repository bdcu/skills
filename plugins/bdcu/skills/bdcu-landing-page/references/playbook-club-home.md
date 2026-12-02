# Playbook: home page of the community

Goal: the reader understands who the community is and joins (link `{ action: "join" }`), or registers for the nearest event.

## Suggested structure

1. Hero: `hr-center-proof` or `hr-split-proof`. The headline says what the community helps members achieve; the main button "Tham gia" carries the join action.
2. Introduction: `ab-story` or `mk-we-are`, from the description in `bdcu_get_club_context`.
3. What members get: `fe-grid-3` or `mk-perks-grid`.
4. Upcoming events: `dyn-events-grid` (it takes the community's real events by itself).
5. Figures: `st-strip`, only when the person gives real figures.
6. FAQ: `fq-center`.
7. Closing call to action: `ca-card-center`, with the same action as the hero.

The home page has the path `/` and already exists: change it with `bdcu_edit_page` (path "/"), do not create a new page. To redo the whole page, delete the old blocks and insert the new ones with `insertBlock`.
