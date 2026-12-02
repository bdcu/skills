# Block format

`blocks` of `bdcu_save_form` (and of `registrationForm` in `bdcu_save_event`) is a list of objects. The `type` of a block says what it is: for a question it is the kind of question itself (`short_text`, `single_choice`, ...), never the word "question". Use exactly these names.

## A question

```json
{ "id": "name", "type": "short_text", "label": "Họ và tên", "required": true }
```

- `type`: `short_text`, `long_text`, `number`, `email`, `phone`, `date`, `single_choice`, `multi_choice`, `dropdown`, `multi_select`.
- `label`: the question. `description`: small text under it (plain text). `required`: true or false.
- A choice question carries `options` as a list of plain strings, at least two:

```json
{ "id": "distance", "type": "single_choice", "label": "Cự ly muốn thử", "required": true, "options": ["5km", "10km", "21km"] }
```

- Optional: `placeholder`, `allowOther` (a "Khác" box), `display` (`row` or `list`), `profileBinding` (`legalName`, `phoneNumber`, `dateOfBirth`, `gender`, `tshirtSize`, `shippingAddress`) to fill the answer from the member profile.
- There are no fields named `kind`, `title`, `help`, `showIf` or `equals`: the condition is a separate block (below).

## Text, callout, divider, page break

```json
{ "id": "intro", "type": "text", "text": "Điền trong khoảng hai phút." }
{ "id": "note", "type": "callout", "text": "Mỗi người chỉ điền một lần." }
{ "id": "line", "type": "divider" }
{ "id": "page2", "type": "page_break", "title": "Thông tin thêm", "nextLabel": "Tiếp tục" }
```

## A condition shows blocks only for some answers

```json
{ "id": "when21", "type": "logic", "when": { "questionId": "distance", "op": "is", "value": "21km" }, "show": ["best10"] }
```

`when.questionId` is the id of a question above; `op` is `is` or `is_not`; `value` is exactly one of that question's options; `show` is the list of ids of the blocks that appear. Put the condition block after the question and before the blocks it shows:

```json
[
  { "id": "distance", "type": "single_choice", "label": "Cự ly", "required": true, "options": ["5km", "21km"] },
  { "id": "when21", "type": "logic", "when": { "questionId": "distance", "op": "is", "value": "21km" }, "show": ["best10"] },
  { "id": "best10", "type": "short_text", "label": "Thành tích 10km gần nhất" }
]
```

For the registration form of an event, a condition can depend on the option of registration: `"questionId": "@tier"` and `"value"` the id of the option.

## A charge

```json
{ "id": "fee", "type": "charge", "label": "Phí tham gia", "amount": 150000 }
{ "id": "fee", "type": "charge", "label": "Phí theo cự ly", "priceFrom": { "questionId": "distance", "prices": { "5km": 100000, "21km": 300000 } } }
```

Only after the person chose the amounts. The charge comes after the question it depends on. A registration form of an event has no charge.
