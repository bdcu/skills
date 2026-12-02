# Registration form of the event

The registration form asks a person a few questions while they register for the event (a phone number, a size, who they come with). It is one form per event. It is written the way a form of its own is written (see `bdcu-form-writing`), with a few differences.

The blocks have exactly the shape of the form skill: see `bdcu-form-writing` `references/block-format.md` (the `type` of a question is its kind, such as `short_text` or `single_choice`; options are plain strings; a condition is its own `logic` block).

## When to add one

Only when the organisers need something the member profile does not already hold: a size, a dietary need, an emergency contact, a choice that changes what they prepare. If they need nothing, do not add a form: a short registration makes more people finish.

## How

- Save the event and its options first. Then send `registrationForm` with `blocks`: the WHOLE form wanted, in order, with the ids from `bdcu_get_event` for blocks that exist.
- A form that is set is switched on. `enabled: false` switches it off and keeps the blocks; `enabled: true` switches it on again.
- Ask only what you will use. Do not ask what the profile holds: use `profileBinding` (`legalName`, `phoneNumber`, `dateOfBirth`, `gender`, `tshirtSize`, `shippingAddress`) so the field is filled in already.
- Few questions are required: only those without which the person cannot take part.

## What it cannot have

- No charge: the price is on the registration option.
- No file question, and no thanks, closing or payment page.

## A question for one option only

A condition can show a question only to people who chose a given option: a `logic` block with `when.questionId: "@tier"`, `op: "is"` and `when.value` the **id of the option** (from `bdcu_get_event`), and `show` the ids of the questions. The condition block comes before the questions it shows. The option must already exist, so when you make the event and its options in the same turn, save the event first and the form in the next call; the API refuses an option that does not exist.

## Confirmation

Changing the form of a public event, or of an event that already has registrants, needs the person's agreement: the people who register later see the new form, the people who registered are not asked again. Dropping a question that already has answers keeps the old answers but they stop showing; the API names the question. Switching a form off when it has answers needs the person's agreement too. Show the lines, and call again with `confirm: true` only after they agree.

## After

The answers are read in the Portal (`adminUrl`), not through the assistant: they are people's details, and the assistant does not read them.
