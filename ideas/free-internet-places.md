# Free internet places

Parks with free Wi-Fi and public libraries near a place.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access to Jobs](https://github.com/dougdevitre/access-to-jobs), [Access to Education](https://github.com/dougdevitre/access-to-education)

**Main caution:** Library hours are not in the data, and the Wi-Fi may be down.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Free Wi-Fi in parks, City of St. Louis](../catalog/sources/stl-park-wifi.json) | No key | Not confirmed | None |
| [Public libraries](../catalog/sources/imls-public-libraries.json) | No key | Yes | Places and addresses |
| [Internet service reported by providers (National Broadband Map)](../catalog/sources/fcc-broadband-map.json) | Free login | Not confirmed | Places and addresses |

**Ask first:** we could not confirm the reuse terms for Free Wi-Fi in parks, City of St. Louis; Internet service reported by providers (National Broadband Map). Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

A person without internet at home still has to apply for jobs, do homework and see a doctor online.

## Who it helps

Students, job seekers and anyone whose service was cut off.

## Steps

1. Load [St. Louis parks with free Wi-Fi](../catalog/sources/stl-park-wifi.json). For other cities, start with libraries only.
2. Load [public libraries](../catalog/sources/imls-public-libraries.json) for the state.
3. Show the closest ones, with a link to each library's own site for hours.
4. If you want to show home service, link to the FCC's own map. The [FCC data](../catalog/sources/fcc-broadband-map.json) shows what companies say they offer, not what a home can get.

## Protect people

- Say "check before you go". The library file is a year or two old, and it has no hours.
- Remind people not to use public Wi-Fi for banking or private messages.
- Suggest parks only during open hours.
- Do not save the place someone looked from.

## A small first version

It is ready when:

- One place gives a short list of libraries and parks, with the closest first.
- Every library links to its own site.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
