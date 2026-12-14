# Blind Spots note format, version 0.1

Draft, December 2026. This is the shape of every note in the Aral Sea prototype, written down so that other tools can read and write the same notes. It will change during the fellowship, with contributors.

## Principles

1. Every note says what kind of knowledge it is.
2. Every note says how sure its author is of the place.
3. Every note says which years it speaks about.
4. Every note says where it comes from, or that it gives no source.
5. A note belongs to its author, who can change or withdraw it.

## Fields

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Stable identifier of the note. |
| `kind` | yes | One of `data`, `interpretation`, `situated`, `speculation` (see below). |
| `text` | yes | The note, in the words of its author. Up to 500 characters in the prototype. |
| `lat`, `lng` | yes | Centre of the place, in decimal degrees (WGS 84). |
| `r` | yes | How sure the author is of the place, as a radius in metres. The prototype offers 1000, 10000 and 40000. Drawn on the map as a ring. |
| `blind` | yes | `true` if a satellite cannot show what the note describes (a blind spot), `false` if it is in the images. |
| `from`, `to` | yes | First and last year the note speaks about. |
| `day` | no | A single day (`YYYY-MM-DD`), when the note is about one. The map then shows the satellite image of that day. |
| `source` | yes | `{ label, url }`, or `null` when the author gives no source. The map then says "No source given". |
| `author` | no | Name as the author wants it shown. |
| `status` | yes | How the note reached the map: `seed` (written for the study), `call` (an open call waiting for its author), `visitor`, `invited`, or `mine` (a visitor's own note, kept in their browser). |
| `statusText` | no | One line on the author's standpoint, for example "written from research, not from the place". |
| `review` | no | What was corrected after review, by whom and when. |
| `original` | no | The note in the language its author gave it, as `{ lang, label, text }`, when `text` is a translation. Shown next to the translation. |
| `photos`, `cap` | no | Photographs with alt text, and a caption with credit. |

### Kinds

- `data`: what an instrument measured or a record states. It names its source.
- `interpretation`: one reading of the evidence. Another reader may see it otherwise.
- `situated`: what is known from being in the place: living there, working there, or visiting.
- `speculation`: a question, or a proposal for what might be worth observing differently.

## Planned for version 1

Not yet in the prototype:

- `translator`: who translated a note shown in translation.
- `consent`: how and when the author agreed to publication, and whether the note may go into the open dataset.
- `reviewers`: the two readers who checked that the kind fits the statement (one from the sciences, one from the place or the arts).
- `withdrawn`: a record that the author withdrew the note, without keeping its text.

## Example

The first note from a resident of Aralsk, as it appears in `assets/app.js`:

```js
{
  id: "i3", lat: 46.795, lng: 61.665, r: 10000,
  kind: "situated", blind: true, from: 2025, to: 2026,
  status: "invited",
  author: "Akimzhan Satybayev, local guide, Aralsk",
  text: "Nothing has changed. The water goes away every day; there is little water. The fishermen catch fish while there are fish, but the water is leaving. But people live in Aralsk and in the villages.",
  statusText: "A note from a resident of Aralsk, spoken in Russian and translated into English",
  original: { lang: "ru", label: "Russian", text: "Ничего не изменилось. Вода каждый день уходит, воды мало. Рыбаки ловят рыбу, пока есть рыба, а вода уходит. Но люди живут в Аральске и в аулах." },
  source: { label: "Voice message, 14 December 2026" }
}
```

In the prototype, `to` is written as `MAX_YEAR` (the current year) for notes that still hold today.
