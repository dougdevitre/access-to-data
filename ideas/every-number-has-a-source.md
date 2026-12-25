# Every number has a source

A small piece of a web page that shows who published a number, its date and its license.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** Any project

**Main caution:** A source line does not make a number right. Read the care note too.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Bank branches](../catalog/sources/fdic-bank-branches.json) | No key | Yes | Places and addresses |
| [Public libraries](../catalog/sources/imls-public-libraries.json) | No key | Yes | Places and addresses |
<!-- END GENERATED: facts -->

## The problem

People see a number online and cannot tell who counted it, when, or if they may use it.

## Who it helps

Anyone who reads your page, and anyone who builds the next one.

## Steps

1. Load [exports/catalog.json](../exports/catalog.json) when you build your site.
2. Give each number on your page the `id` of its source.
3. Write a small piece of code that takes the `id` and shows the publisher, the date of the data, the license and the credit line.
4. Show the `trust_level` in plain words, such as "official count" or "computer estimate".
5. Stop the build when a number has no source.
6. Try it with an easy source first, such as [bank branches](../catalog/sources/fdic-bank-branches.json) or [public libraries](../catalog/sources/imls-public-libraries.json).

## Protect people

- A source line does not make a number right. Show the care note too.
- Use the date of the data, not the date of your page.
- When the catalog says the terms are not confirmed, say the same. Do not guess.

## A small first version

It is ready when:

- Every number on one page opens a small box with its publisher, date, license and care note.
- A number without a source stops the build.
- The box works with a keyboard and a screen reader.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
