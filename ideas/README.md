# Project ideas

<!-- BEGIN DISCLAIMER: synced from dougdevitre/access-to, edit it there -->
> [!IMPORTANT]
> **Educational information only.** Access to Data is not legal, medical, mental health, financial or safety advice, and using it creates no professional relationship. **In danger now? Call 911. For crisis support, call or text 988.** Confirm anything important with the official source or a licensed professional. Read the full [disclaimer](../DISCLAIMER.md).
<!-- END DISCLAIMER -->

Things a developer could build with the [catalog](../README.md#the-catalog). Each page has the problem, the sources, the steps, how to protect people, and a small first version.

<!-- BEGIN GENERATED: ideas (npm run build) -->
| # | Idea | What it does | Fits | Size |
|---|---|---|---|---|
| 1 | [Food near a bus stop](food-near-a-bus-stop.md) | Stores that accept SNAP and farmers markets, listed by how close they are to a bus or MetroLink stop. | [Access to Food](https://github.com/dougdevitre/access-to-food) | Small |
| 2 | [Family help finder](family-help-finder.md) | WIC offices, Head Start programs and health centers near a place, on one page. | [Access to Services](https://github.com/dougdevitre/access-to-services), [Access to Health](https://github.com/dougdevitre/access-to-health) | Small |
| 3 | [Find a housing counselor](housing-counselor-finder.md) | HUD-approved agencies that help with rent, buying a home and missed payments, by place and language. | [Access to Housing](https://github.com/dougdevitre/access-to-housing) | Small |
| 4 | [Jobs you can reach by bus](jobs-by-bus.md) | How many jobs sit near the stops a person can reach without a car. | [Access to Jobs](https://github.com/dougdevitre/access-to-jobs) | Large |
| 5 | [Weather and air banner for caregivers](weather-and-air-banner.md) | A small banner that shows active weather alerts and today's air quality for one place. | [Access for Seniors](https://github.com/dougdevitre/access-for-seniors) | Small |
| 6 | [Compare nursing homes and hospitals by public facts](compare-care-facts.md) | Official facts about a few places, side by side, with a link to each source. | [Access for Seniors](https://github.com/dougdevitre/access-for-seniors), [Access to Health](https://github.com/dougdevitre/access-to-health) | Medium |
| 7 | [Flood facts for a place](flood-facts.md) | FEMA's flood zone, the nearest river gauge and past claims for the area, explained in plain words. | [Access to Housing](https://github.com/dougdevitre/access-to-housing), [Access to Safety](https://github.com/dougdevitre/access-to-safety) | Medium |
| 8 | [Who represents this address](who-represents-this-address.md) | The ward and the state and federal districts for a place, with links to the official pages. | [Access to Civics](https://github.com/dougdevitre/access-to-civics) | Small |
| 9 | [Free internet places](free-internet-places.md) | Parks with free Wi-Fi and public libraries near a place. | [Access to Jobs](https://github.com/dougdevitre/access-to-jobs), [Access to Education](https://github.com/dougdevitre/access-to-education) | Small |
| 10 | [Lead pipe explainer](lead-pipe-explainer.md) | What "lead", "not lead" and "unknown" mean for a water line, with counts by neighborhood. | [Access to Health](https://github.com/dougdevitre/access-to-health) | Medium |
| 11 | [Vacant lots to useful places](vacant-lots-to-useful-places.md) | Land bank lots that are for sale, with the zoning and the nearest stop, for groups that want to start a garden or a small project. | [Block Crew](https://github.com/dougdevitre/access-to-crew), [Access to Business](https://github.com/dougdevitre/access-to-business) | Large |
| 12 | [Where to plant trees](where-to-plant-trees.md) | Tree cover and City trees by area, to help a group choose where to look first. | [Access to Health](https://github.com/dougdevitre/access-to-health), [Block Crew](https://github.com/dougdevitre/access-to-crew) | Medium |
| 13 | [Schools and child care by area](schools-and-child-care-by-area.md) | How many schools and child care programs are in each area, with links to the official search tools. | [Access to Education](https://github.com/dougdevitre/access-to-education) | Medium |
| 14 | [Opening a business here](open-a-business-here.md) | Kinds of businesses, jobs and recent permits around a place someone is thinking about. | [Access to Business](https://github.com/dougdevitre/access-to-business) | Medium |
| 15 | [Mangrove and coast change](mangrove-and-coast-change.md) | Before-and-after maps of mangroves and water along a coast, such as Belize. | Any project | Large |
| 16 | [Every number has a source](every-number-has-a-source.md) | A small piece of a web page that shows who published a number, its date and its license. | Any project | Small |
<!-- END GENERATED: ideas -->

**Good ones to start with: 1, 2, 3, 5 and 8.** They are small, they help people directly, and their sources need at most one free key. Their pages have more detail than the others.

## What the sizes mean

| Size | Meaning |
|---|---|
| Small | One or two pages, and data you can load as it is |
| Medium | Data that must be joined or counted by area first |
| Large | Big files or a lot of calculation, and someone who knows the subject to check it |

## Rules for every idea

- **Do not save where someone lives or what they looked for.** Do the lookup in their own browser when you can.
- **Count by area.** Never show one person's home.
- **Do not rank neighborhoods or people.** List areas from A to Z.
- **Say what you do not know.** When a source does not answer, say so. An empty list can look like good news.
- **Keep keys on a server.** Never put one in a web page or in this repo.
- **Ask when the terms are not confirmed.** Each page names the sources to ask about.

## What we have not done

Nobody has built these from start to finish yet, and the pages hold no tested code. If you build one, open an issue and tell us what was wrong or missing.

## Add an idea

1. Add it to the end of [ideas.json](ideas.json). Use only sources that are in the catalog.
2. Copy a page in this folder and keep its headings.
3. Run `npm run build` and `npm run ci`.

A person reviews every idea before it is added, and asks one question first: could this hurt someone?
