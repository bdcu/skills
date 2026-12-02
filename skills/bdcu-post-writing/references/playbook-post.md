# Playbook: post

Goal: a post that reads in 2 to 4 minutes and is useful to members or to people who are interested. The post is written in Vietnamese.

## Structure

1. Title under 70 characters, saying what the reader gets. (The limit that is checked is 150.)
2. Excerpt (`excerpt`): 1 to 2 sentences, shown in the list of posts and when the post is shared.
3. Opening of 2 to 3 sentences, no long greeting.
4. Body split with `##` headings (and `###` under a `##`), 2 to 4 sentences per paragraph; use a list for steps or tips.
5. End with one action and its link: register for an event, join, read more. The structure review looks for a link in the last two blocks.

## Kinds of post

- Event recap: real figures, how it felt, pictures, thanks to the people who helped, the next event. Without figures from the person, write without figures.
- How-to: the problem, the steps, the mistakes people make.
- Introducing a member or an instructor: only with information the person gave.

## Pictures

A cover (`coverUrl`) and, where it helps, pictures in the body: `![Vietnamese alt](https://...)` on its own line. Pictures on lines that follow each other make a gallery of 2 to 12. A line holding only a YouTube or Vimeo link makes a video. Pictures come from `bdcu_search_stock_images` or `bdcu_list_images`; the person replaces stock photos with their own in the Portal.

## What the structure review checks

`bdcu_save_post` returns `issues`. An `error` stops publishing: no title, an empty body, a title over 150 or an excerpt over 300 characters, a `###` heading before any `##`, a gallery outside 1 to 12 pictures, a date in the future without `status: "published"`. A `warn` only reports what is missing: excerpt, cover, category, picture descriptions, headings in a post over 400 words, a closing link, stock photos, and words BDCU does not use. Fix them in the same turn, or tell the person.
