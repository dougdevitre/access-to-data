# Who represents this address

The ward and the state and federal districts for a place, with links to the official pages.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access to Civics](https://github.com/dougdevitre/access-to-civics)

**Main caution:** Look the address up without saving it. Do not use it for polling places.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Address and map point lookup (Census Geocoder)](../catalog/sources/census-geocoder.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [Missouri House and Senate districts](../catalog/sources/mo-legislative-districts.json) | No key | Not confirmed | Places and addresses |
| [Ward boundaries, City of St. Louis](../catalog/sources/stl-wards.json) | No key | Not confirmed | None |

**Ask first:** we could not confirm the reuse terms for Address and map point lookup (Census Geocoder); Missouri House and Senate districts; Ward boundaries, City of St. Louis. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Many people do not know which ward or district they live in, so they do not know whom to call about a street light or a state law.

## Who it helps

Residents, students, neighborhood groups and people who just moved.

## Steps

1. **Pick how people look.** There are two ways, and the first one is more private. The chart below shows both.
2. **Way 1: a tap on a map.** Download the shapes for [Missouri House and Senate districts](../catalog/sources/mo-legislative-districts.json) and [St. Louis wards](../catalog/sources/stl-wards.json). The person taps a spot, and the browser finds which shapes hold it. The spot never leaves the phone.
3. **Way 2: a street address.** The [Census geocoder](../catalog/sources/census-geocoder.json) turns an address into a map point and names its districts. It works for the whole United States. Use `benchmark=Public_AR_Current`, `vintage=Current_Current` and `format=json`.
4. **Read the answer with care.** Some district names hold a year, such as "2026 State Legislative Districts - Upper". Look for the words, not the year, because the year changes.
5. **Link to the official page.** Show the ward or district number and a link to the government's own member page. Do not copy names of office holders, because they change after elections.
6. **Show doubt.** When a point is close to a line, or two sources disagree, say so and send people to the official lookup.

```mermaid
flowchart LR
    A[Tap on a map] --> B[Phone compares the spot with district shapes]
    C[Type an address] --> D[Census geocoder names the districts]
    B --> E[Show districts and official links]
    D --> E
```

## Protect people

- An address can be someone's home. Do not save it, log it or put it in the web address.
- The Census geocoder does not take direct calls from other web pages. If you use a small server, turn off logs for that request. If you use the JSONP option instead, your page runs a script sent by the Census Bureau, so weigh that choice.
- Tell people that the address goes to the Census Bureau before they press the button.
- Do not use this for polling places or voter registration. Link to the election office.
- Treat every party the same. Show no opinions and no voting advice.

## A small first version

It is ready when:

- A tap or an address gives a ward, a House district and a Senate district.
- Each one links to an official page.
- A test with an address near a line shows the "close to the line" note.
- You looked at your own server logs, and no address is in them.

## Leave out for now

- Names, photos and votes of office holders.
- Letters or emails sent for people.
- Any list of who looked.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
