# Conditions and pages

## A condition shows a question only for some answers

A `logic` block says: when the answer to the question `when.questionId` is (or is not) a value, show the blocks in `show`. Use it to keep a form short: "Bạn đi cùng ai?" with the answer "Nhóm" shows "Tên nhóm".

- The condition block comes after the question it depends on and before every block it shows. The review flags `LOGIC_ORDER` otherwise.
- `when.value` is exactly one of the options of that question.
- A block shown by a condition is hidden otherwise, and a required question that is hidden is never asked.
- Do not chain conditions into a maze: one level is enough.

## Pages

A `page_break` ends a page. Use it when a form has more than about twelve questions or two clear parts. Give the page a short `title` and, when the default is not clear, the `nextLabel` of the button that leads on ("Tiếp tục"). A form of a few questions needs no page break.

## For the registration form of an event

A condition can depend on the registration option with `questionId: "@tier"` and the option id as `value`. A page break there has no thanks, closing or payment page.
