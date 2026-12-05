# STRATEGY.md — A Poem for the Last Message You Never Sent

## The entry

One free-verse poem, 376 characters, about twelve words typed in
November and never sent: "I'm sorry. I miss you. I hope you're happy.
Please come home." The poem never explains the message — it shows the
ritual of keeping it: opening the draft every few months, changing a
comma, closing it again.

## Why it wins pairwise

The judge weighs, in order: (1) on-theme, (2) feeling, (3) imagery,
(4) rhythm and language, (5) originality.

1. **On-theme, unmistakably.** Every line is about the unsent
   message itself — the draft, the words, the waiting — not about a
   breakup in general. A poem that drifts off-theme loses to any
   poem that stays on it; this one cannot drift.
2. **Feeling over explanation.** The poem carries the message by its
   weight: a sentence kept for months, tended like a drawer. The
   reader feels the unsent words instead of being told what they
   mean.
3. **Imagery that works.** The draft as a drawer; the phone calling
   it "unfinished business"; the comma changed and nothing else.
   Each image is concrete, everyday, and does the emotional work —
   no decoration for its own sake.
4. **Rhythm and language.** Three short stanzas in plain speech, line
   breaks that breathe, and a closing line that turns the whole
   poem: the sentence will outlive the writer, "still waiting for a
   braver version of me." Controlled, alive, no wasted words.
5. **Originality.** The angle is the caretaking of the draft, not the
   familiar 2 a.m. typing scene or the deleted text — both of which
   the contest description itself already names, so the field will
   be full of them. This poem goes where the field does not.
6. **Tie-break edge.** Short text (376 characters, 378 bytes) — on an
   exact win-rate tie, the smaller text places first.

## What was rejected

- A voicemail to a dead father: strong feeling, but the
  "number no longer in service" turn is a known move.
- An apology over a boiled kettle: warm frame, but the kettle does
  not earn its second appearance and the close is weaker.
- Any version naming "2 a.m." — the brief itself uses it; half the
  field will too.

## Program

`main.ts` (Node, no dependencies) writes the poem to
`/output/entry.txt`, checks the kit gate (UTF-8, 1–1000 characters,
not only white space), and reads the file back to verify the bytes.
Deterministic: no randomness, no clock, no network. Two runs are
byte-identical.
