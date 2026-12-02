# Markdown for an email body

`body` is Markdown. The system reads it with the same reader as the paste of the Portal editor, so only what the editor can hold is kept; what it cannot is left out or made simpler.

## What is read

| Write | Becomes |
|---|---|
| `## Tiêu đề` or `### Tiêu đề nhỏ` | A heading |
| A paragraph (blank line between paragraphs) | A text block; `**bold**`, `*italic*` and `[a link](https://...)` stay inside it |
| A line that is only `[Đăng ký ngay](https://...)` | A button |
| `---` | A divider |
| Lines starting with `- ` or `1. ` | A list |
| Lines starting with `> ` | A quote |
| `{{recipient.name\|bạn}}`, `{{club.name}}`, `{{club.url}}`, `{{club.events_url}}` | The recipient's name (or "bạn"), the community's name and links |

A first line `Subject: ...` above the body is taken as the subject and a line `Preview: ...` as the preview line; the rest is the body.

## What is not available

Pictures, tables, columns, cards of facts and the header and footer. A link must start with `https://`; any other link is dropped. A variable that is not listed above is reported, not removed: do not invent variables.

## Example

```markdown
## Lịch chạy tháng 12

Chào {{recipient.name|bạn}},

Sáng thứ bảy hằng tuần, 5h30 tại Hồ Tây. Ai đến cũng được, chạy theo sức mình.

- 6/12: chạy nhẹ 5km
- 13/12: chạy 8km theo nhóm
- 20/12: chạy 10km có tính giờ

[Xem lịch và đăng ký](https://chaysang.example.com/lich)

Hẹn gặp bạn,
{{club.name}}
```

## Writing back

`bdcu_get_campaign` returns the body as Markdown in the same way. If `bodyComplete` is false, the email has blocks Markdown cannot say; see Step 4 of the skill before you write `body`.
