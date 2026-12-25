# Flood facts for a place

FEMA's flood zone, the nearest river gauge and past claims for the area, explained in plain words.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Medium · **Fits:** [Access to Housing](https://github.com/dougdevitre/access-to-housing), [Access to Safety](https://github.com/dougdevitre/access-to-safety)

**Main caution:** It is not a flood determination or a warning service.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [FEMA flood zones (National Flood Hazard Layer)](../catalog/sources/fema-flood-zones.json) | No key | Not confirmed | None |
| [Flood insurance claims](../catalog/sources/fema-flood-insurance-claims.json) | No key | With conditions | Places and addresses |
| [River and stream readings (USGS)](../catalog/sources/usgs-river-readings.json) | No key | Yes | None |
| [River forecasts and flood stages (NOAA)](../catalog/sources/noaa-river-forecasts.json) | No key | Not confirmed | None |

**Ask first:** we could not confirm the reuse terms for FEMA flood zones (National Flood Hazard Layer); River forecasts and flood stages (NOAA). Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Flood maps, river levels and past claims live on three different sites, and their words are hard to read.

## Who it helps

Renters, home buyers, owners and small businesses.

## Steps

1. Ask [FEMA flood zones](../catalog/sources/fema-flood-zones.json) which zone holds a map point. Explain the zone in one sentence.
2. Find the closest gauge in [river readings](../catalog/sources/usgs-river-readings.json), and its flood levels in [river forecasts](../catalog/sources/noaa-river-forecasts.json).
3. Add up [past flood insurance claims](../catalog/sources/fema-flood-insurance-claims.json) for the whole ZIP Code or county, by year.
4. Put the three facts on one page, each with its own date and a link.

## Protect people

- Say on the page: "This is not a flood determination." Link to FEMA's Flood Map Service Center for one address.
- Never say that a place is safe. Floods happen outside the mapped zones, and few claims can just mean few people have flood insurance.
- Never show claims as points on a map. FEMA rounds the places to protect people.
- This is not a warning service. Link to Weather Service alerts and keep 911 first.

## A small first version

It is ready when:

- One map point gives a zone, a gauge and an area count, each with a date.
- When there is no digital map for a place, the page says so.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
