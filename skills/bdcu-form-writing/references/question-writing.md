# Writing questions

Each question asks one thing, in the words of the person who answers.

## The label

- A direct question or a short request: "Bạn chọn cự ly nào?", "Số điện thoại liên hệ".
- One idea. If you want to write "và", it is two questions.
- No jargon of the organisers. No "vé", "suất", "đơn": say "đăng ký", "chỗ".
- Use the small text (`description`) only for what the person must know to answer well (a format, an example), not to repeat the label.

## Choose the kind

- `short_text` for a name or a short answer, `long_text` for a story or a reason, `number` for a count, `email`, `phone`, `date`.
- `single_choice` when one answer fits (a few options, shown in a row with `display: "row"` or as a list), `dropdown` when there are many options, `multi_choice` and `multi_select` when several can apply.

## The options

- At least two, complete (every person finds theirs) and not overlapping.
- Short; the same grammar in each.
- Add `allowOther: true` when you cannot list them all.
- An option that sets a price is named by what the person gets ("Có huấn luyện viên"), not by the price.

## Required or not

Required only when the answer is needed to use the form. A long form with many required questions loses people; `issues` warns above eight.

## The member profile

A question can be filled from the member profile with `profileBinding` (`legalName`, `phoneNumber`, `dateOfBirth`, `gender`, `tshirtSize`, `shippingAddress`). Use it for what the person has already given the community, so they are not asked twice. It is not for an anonymous form. Ask only for what you will use: an identity number needs a real reason.
