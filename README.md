# Ebola in DR Congo: mining sites and fruit bats

A worked example for [Fieldwork](https://github.com/fieldwork-app/fieldwork). **In preparation.** The project holds one
workflow so far, a search of the literature; the mining sites and bats are not in it yet.

*What this example asks, in a sentence: to be written by the example's author.*

## Inputs, and where each stands

| Input | Source | Licence | State |
| --- | --- | --- | --- |
| Mining and mineral facilities | U.S. Geological Survey, Minerals Yearbook table of Africa's major mineral facilities: 1,592 facilities, 49 in DR Congo, locations in degrees, minutes and seconds | to confirm (USGS publications are generally public domain) | read, not yet added |
| Bat occurrence records | Monadjem et al. (2024), *African bat database: curated data of occurrences, distributions and conservation metrics for sub-Saharan bats*, Scientific Data 11:1309, [doi:10.1038/s41597-024-04170-7](https://doi.org/10.1038/s41597-024-04170-7): 17,285 records of 266 species, decimal degrees | CC BY 4.0, as stated on its figshare record | to be fetched on first use from the authors' copy, not copied here |
| Ebola outbreak and spillover locations | open sources to choose | to confirm | not chosen |
| Boundaries, population | geoBoundaries, WorldPop, through Fieldwork's own steps | as each states | — |
| The literature on Ebola, bats and mining | OpenAlex, Europe PMC and PubMed Central, searched with Fieldwork's Find literature for each term | OpenAlex CC0; Europe PMC's and PubMed Central's records keep their services' terms; abstracts removed | searched 2026-12-06 (UTC), in the project |

## The literature

The search: *Ebola* or *Ebola virus disease*, and *bats* or *fruit bats*, and *mining*, published 2014 to 2024, in
OpenAlex, Europe PMC and PubMed Central, every page each source holds (`data/terms.csv`, `scripts/search.mjs`). Run on
6 December 2026 (UTC).

| Source | Works sent | Of | Requests |
| --- | --- | --- | --- |
| OpenAlex | 958 | 958 | 5 |
| Europe PMC | 369 | 369 | 1 |
| PubMed Central | 582 | 582 | 4 |

**1,283 works** after works found by more than one source were merged by DOI.

In `fieldwork-project.json.gz`, one workflow: **Search terms** → **Find literature for each term**, the search as kept →
**Deduplicate records**, *One row per work* (82 pairs sharing a title wait under **Review pairs**; 3 works with no title
are not compared) → **Total within groups** by venue type, work type and journal → **Table**; by year → **Chart**; and
**Appraise works** (no work decided) → **Table of appraised works**, one row per country of a work → **Total within
groups** by country → **Table**.

What it finds, before anyone has read a work: 275 works in 2021, the most of any year; one dated 2025 by its source,
kept as given. 502 have no ISSN and 161 no type from their source. The most works in one venue are in SSRN (47) and
*Viruses* (28). Authors' institutions are in 121 countries, the United States the most (282 works). The word *mining*
matched wherever a source found it, not only in titles: 15 titles name mines or mining, and 7 name data or text mining.

## What was found in the mining table

The table gives each location twice: in degrees, minutes and seconds, and in decimal degrees. Read with Fieldwork's
reader for degrees, minutes and seconds, 582 of 652 rows that carry both agree exactly and 13 more within rounding.
57 disagree, almost all in the table's own decimal columns, among them one DR Congo site whose two columns put it on
opposite sides of the equator. Six values cannot be read as written, and seven state no hemisphere. These are kept as
the table has them.

## Files

| File | What it is |
| --- | --- |
| `fieldwork-project.json.gz` | The Fieldwork project |
| `data/terms.csv` | The search terms |
| `data/search.json.gz` | The search as Fieldwork kept it, abstracts removed |
| `scripts/search.mjs` | Runs the search with Fieldwork's own search (an OpenAlex key needed) |
| `scripts/build_project.mjs` | Builds the project with Fieldwork's own modules and runs it before writing |
| `provenance.json` | What was run, when, and with which versions |

## Licence

The repository's own files are CC0-1.0. Each input keeps its own licence; see NOTICE.txt.
