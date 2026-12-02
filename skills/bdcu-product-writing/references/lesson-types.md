# Lesson types

The kind of a lesson is `VIDEO`, `TEXT`, `FILE` or `LIVE`. The server works it out from what the lesson holds (a live time makes it `LIVE`, a video link makes it `VIDEO`); send `type` only to say it clearly.

## TEXT

A lesson read on the page. The body goes in `markdown`. Template:

1. The goal in one sentence: what the learner will be able to do after this lesson.
2. The main content in short sections with `##` headings.
3. An example, real and concrete.
4. "Làm ngay": one action to do now.
5. A closing sentence that points to the next lesson.

## VIDEO

A lesson built around a YouTube or Vimeo link (`videoUrl`). Videos are not uploaded here; ask the person for the link. Add a short body: what the video covers and the action to do after watching, and `durationSeconds` when known.

## FILE

A lesson that hands over a file. Files are not uploaded through this tool: describe the lesson, and tell the person to attach the file in the Portal.

## LIVE

A live online session (Zoom, Google Meet and the like), never an offline event.

- `liveStartsAt` and `liveEndsAt` as ISO 8601 with a time zone (`+07:00`), `liveUrl` the meeting link. Take all three from the person; never make up a link. A teacher often creates the link only before teaching, so it is normal to leave `liveUrl` empty for now and say so.
- The body says what the session covers, what to prepare, and that learners who miss it get the recording.
- A lesson that is not `LIVE` cannot carry a live time or link.

## Exercises

There is no "assignment" kind and no submission or grading. An exercise is a normal lesson: describe the task, the material, and what a good result looks like.

## Flags

- `published`: shown to learners. A new lesson is not published until you say so; the course needs at least one published lesson to go on sale.
- `preview`: free to view before buying.
