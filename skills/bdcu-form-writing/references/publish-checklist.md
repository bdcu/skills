# Before putting a form online

Go through this with `bdcu_get_form` open. Putting a form online opens it to everyone it is for.

## Must be true (the API and `issues` refuse otherwise)

- A title and at least one question, each question with a label, each choice with at least two options.
- Conditions point at a question above them and show blocks below them.
- A charge that depends on a choice points at a choice question above it.
- A form with a charge: a payment account connected in the Portal (Tài chính).
- The closing time is after the opening time; a limit is a whole number of at least 1.
- Anonymous: no file question and no profile question.

## Check with the person

- Who may fill it: signed in (the default), members only, or anonymous. A guest on a form for people signed in is asked to sign in first.
- The times and the limit, read back exactly as the confirmation lines will show them.
- The charge, if any, and the account it goes to.
- Whether people may change their answer afterwards (`allowEdit`).

## After

- Send `publicUrl`.
- Say that the answers are read in the Portal (`adminUrl`), not through the assistant.
- To stop taking answers, close the form; it cannot go back to draft. Putting it online again after a change gives new people the new version while the answers already given keep the version they were given on.
