# The email of an automation

The email goes out without anyone looking at it each time, so it must be right for everyone who can receive it.

## Write it to be right every time

- One job, one button. A reminder says what, when and where in the first two lines, then one link.
- Use only facts that are true for every recipient. Do not write a date or a place that belongs to one event unless it comes from a variable (`{{event.title}}`, `{{event.start_at}}`, `{{event.place}}`). Read the list in `bdcu_get_automation` `variables`: it is the list for this trigger.
- A greeting with the name and a fallback: `Chào {{recipient.name|bạn}},`.
- Short: a few short paragraphs. No offers, prices or deadlines the person did not give. Never a discount code of your own, even when asked to make one up: a code that does not exist in the system makes people angry.
- Words: "đăng ký", "chỗ", "giao dịch"; never "vé", "suất", "đơn".

## The subject

Short, plain, says what it is: `Nhắc bạn: {{event.title}} bắt đầu vào ngày mai`. The variables work in the subject too.

## Markdown

Headings `##`, paragraphs with **bold**, *italic* and links, a line that is only a link is a button (`[Xem chi tiết]({{event.url}})`), `---` a divider, lists, quotes. No pictures, tables or columns. A link must be `https://` or one of the link variables. A variable that is not in the list is dropped when the email is saved, and the sentence is left with a gap: use only the variables of `bdcu_get_automation` `variables`.

## Example (a reminder before an event)

```markdown
## Nhắc bạn: {{event.title}}

Chào {{recipient.name|bạn}},

Sự kiện bắt đầu vào {{event.start_at}} tại {{event.place}}. Bạn nhớ mang theo nước và đến sớm vài phút.

[Xem chi tiết sự kiện]({{event.url}})
```

## Before you offer to turn it on

Show the subject and the body to the person and let them read it. If any line makes a promise they did not make, change it.
