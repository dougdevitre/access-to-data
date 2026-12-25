# Access to Data

<!-- BEGIN DISCLAIMER: synced from dougdevitre/access-to, edit it there -->
> [!IMPORTANT]
> **Educational information only.** Access to Data is not legal, medical, mental health, financial or safety advice, and using it creates no professional relationship. **In danger now? Call 911. For crisis support, call or text 988.** Confirm anything important with the official source or a licensed professional. Read the full [disclaimer](DISCLAIMER.md).
<!-- END DISCLAIMER -->

A list of open data that people can use to build helpful things, with plain notes on how to reach each source, what its license says and what to be careful about.

Part of the [Access To](https://github.com/dougdevitre/access-to) civic tech projects by Doug Devitre, Community Development Catalyst.

> **Early days.** The first entries are samples to settle the format. More sources and a set of project ideas are on the way.

## The catalog

<!-- BEGIN GENERATED: catalog (npm run build) -->
**3 sources**

| Source | Publisher | Covers | Access | Commercial use | Last checked |
|---|---|---|---|---|---|
| [Metro Transit schedules and live feeds, St. Louis](catalog/sources/metro-stl-transit-feeds.json) | Metro Transit (Bi-State Development) | St. Louis region, Missouri and Illinois | No key | With conditions | 2026-12-25 |
| [Recycling drop-off sites, City of St. Louis](catalog/sources/stl-recycling-dropoffs.json) | City of St. Louis, Street Department | City of St. Louis, Missouri | No key | Not confirmed | 2026-12-25 |
| [Stores that accept SNAP](catalog/sources/usda-snap-retailers.json) | USDA Food and Nutrition Administration | United States | No key | Yes | 2026-12-25 |
<!-- END GENERATED: catalog -->

Take the whole list as [JSON](exports/catalog.json) or as a [spreadsheet file (CSV)](exports/catalog.csv).

## How to use an entry

1. **Open the entry** and read the care note first. It names the mistake a careful person could still make.
2. **Check the license.** Open the link and read the publisher's own terms.
3. **Try the data address.** `tested` is the day it last answered us. `null` means we have not tried it.
4. **Give credit** with the line in the entry, next to the number or map.
5. **Show the date** of the data, so people know how old it is.

## What the labels mean

| Label | Meaning |
|---|---|
| Commercial use: Yes | The terms we read allow it. Credit may still be required |
| Commercial use: With conditions | Allowed or not forbidden, with limits the entry explains |
| Commercial use: No | The terms do not allow it without permission |
| Commercial use: Not confirmed | We could not find a clear answer. Ask the publisher first |
| `official_record` | A government or agency's own records or counts |
| `official_estimate` | An official figure that is estimated, often with a margin of error |
| `research_model` | Calculated by a model, not counted |
| `community` | Added by volunteers or reported by the places themselves |

## We link to data. We do not store it

- **Current:** the publisher's copy is the newest one.
- **Private:** some public files hold names or home addresses. We do not copy them.
- **Fair:** each publisher keeps control of its own terms.

**Please protect people in what you build.** Count by area instead of showing one home. Look up a person's address in their own browser and do not save it. Do not rank neighborhoods or people.

## License

The code and the text of this catalog are under the [MIT license](LICENSE). **That license does not cover the datasets.** Each one keeps its publisher's own license. What we write about a license is our reading of it, not legal advice.

## Suggest a source

See [CONTRIBUTING.md](CONTRIBUTING.md).
