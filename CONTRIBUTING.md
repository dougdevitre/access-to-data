# Suggest a source or fix an entry

Thank you for helping. You do not need to write code. Open an issue with the name of the source and a link to the publisher's page, and we can write the entry.

## What belongs here

- Data the publisher offers to the public, with a page we can link to.
- Data that helps people: food, health, housing, jobs, school, transit, safety, the environment.

## What does not

- Copies of datasets. We link to the publisher.
- Data about identifiable people, or leaked or scraped data.
- Anything that needs a way around a password, a token or a site's rules.
- Keys, tokens or passwords, even expired ones.

## Write an entry

You need Node 22.18 or newer.

```bash
npm install
cp catalog/sources/usda-snap-retailers.json catalog/sources/your-source.json
# edit the new file, then:
npm run build
npm run ci
```

The rules are in [catalog/schema.json](catalog/schema.json). The ones people miss most:

- **Read the publisher's own page.** Put every page you read in `checked.pages`.
- **Say how you checked.** `person`, `ai_reader` or `automatic_request`.
- **Do not guess a license.** If you cannot find the terms, use `to_confirm` and `unconfirmed`.
- **`tested` is the day the data address answered you.** If you did not try it, write `null`.
- **Write a real care note.** Say how someone could be misled by this data, or how someone could be hurt.
- **Use plain words.** Short sentences. Explain a short name the first time.

## Check the links

`npm run links` opens every link in the list and prints a report. It takes a few minutes and changes nothing. It also runs by itself once a month.

A person reviews every change before it is added.
