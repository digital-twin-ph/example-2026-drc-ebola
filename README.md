# Ebola in DR Congo: mining sites and fruit bats

A worked example for [Fieldwork](https://github.com/fieldwork-app/fieldwork). **In preparation.** The project holds two
workflows so far: a search of the literature, and the health facilities near the border with South Sudan. The mining
sites and bats are not in it yet.

*What this example asks, in a sentence: to be written by the example's author.*

## Inputs, and where each stands

| Input | Source | Licence | State |
| --- | --- | --- | --- |
| Mining and mineral facilities | U.S. Geological Survey, Minerals Yearbook table of Africa's major mineral facilities: 1,592 facilities, 49 in DR Congo, locations in degrees, minutes and seconds | to confirm (USGS publications are generally public domain) | read, not yet added |
| Bat occurrence records | Monadjem et al. (2024), *African bat database: curated data of occurrences, distributions and conservation metrics for sub-Saharan bats*, Scientific Data 11:1309, [doi:10.1038/s41597-024-04170-7](https://doi.org/10.1038/s41597-024-04170-7): 17,285 records of 266 species, decimal degrees | CC BY 4.0, as stated on its figshare record | to be fetched on first use from the authors' copy, not copied here |
| Ebola outbreak and spillover locations | open sources to choose | to confirm | not chosen |
| Boundaries | geoBoundaries, held in [boundaries](https://github.com/digital-twin-ph/boundaries) at `b1ebf49`: DR Congo's provinces (`COD-ADM1-28894549`, drawn by OpenStreetMap, Wambacher) and South Sudan's states (`SSD-ADM1-48771326`, OCHA South Sudan) | DR Congo **ODbL 1.0**; South Sudan CC BY 3.0 IGO | in the project |
| Health facilities | OpenStreetMap's hospitals and clinics, as the Humanitarian OpenStreetMap Team's country exports on HDX: DR Congo built 5 May 2026 (130,534 bytes), South Sudan 6 May 2026 (10,133 bytes) | **ODbL 1.0** | retrieved 2026-12-21, in the project |
| Population | WorldPop, through Fieldwork's own steps | as it states | — |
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
**Appraise works**, with **What a work is about** (`data/work-classes.csv`) as its classes, any number a work →
**Table of appraised works**, one row per country of a work → **Total within groups** by country → **Table**; one row
per decision → **Table**; one row per class of a work → **Table**.

**A few works appraised, to show how.** Seven works are read on their title and abstract, decided and classed, as
*Fieldwork worked example*; the other 1,276 wait for the reader. Four are kept, among them *Bat-Borne Pathogens and
Public Health in Rural African Artisanal Gold Mines* (2024), classed both *Bats as reservoir hosts* and *Mining as human
exposure*. Three are excluded, two of them because *mining* matched in another sense: B cell receptor repertoires and
bornavirus genomes, each "mined". A work takes as many classes as it is about, so the table of classes has 12 rows for
7 works.

What it finds, before anyone has read a work: 275 works in 2021, the most of any year; one dated 2025 by its source,
kept as given. 502 have no ISSN and 161 no type from their source. The most works in one venue are in SSRN (47) and
*Viruses* (28). Authors' institutions are in 121 countries, the United States the most (282 works). The word *mining*
matched wherever a source found it, not only in titles: 15 titles name mines or mining, and 7 name data or text mining.

## Health facilities near the border with South Sudan

*Which health facilities are within 50 km of the border between DR Congo and South Sudan?* The practitioner's own
workflow, rebuilt through Fieldwork's interface (`tests/ebola-border-facilities-from-scratch.browser.mjs` in Fieldwork),
with one step added so that the band does the selecting.

- **Study area**, twice: Upper Uele and Ituri, the example's two provinces; and South Sudan's Central, Eastern and
  Western Equatoria.
- **Line layer**, the border the two share, as a line.
- **Geometry buffer**, everything within 50 km of the border, as one area. It reaches into both countries.
- **Find health facilities**, once for each country: hospitals and clinics that carry a name, from the HDX export,
  kept inside that country's study area. DR Congo: 84. South Sudan: 241.
- **Points inside the area**, once for each country, with the band as the area. DR Congo: **5** inside the band.
  South Sudan: **1**. The other 319 are drawn faint.
- **Map** of the band, the border and both layers; a **Table** of each country's facilities inside the band.

**What it does not establish.** That these are all the facilities near the border: OpenStreetMap holds what its
mappers have added, and a facility with no name, or tagged as something other than a hospital or clinic, is left out.
That 50 km is the right distance: it is the practitioner's, and the reason for it belongs in the write-up. That a
facility inside the band serves people who cross the border: nearness is all the band measures.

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
| `data/work-classes.csv` | What a work is about, the classes Appraise works offers |
| `data/border-facilities-workflow.json.gz` | The border workflow as Fieldwork exported it after the run, the project's second workflow |
| `scripts/search.mjs` | Runs the search with Fieldwork's own search (an OpenAlex key needed) |
| `scripts/build_project.mjs` | Builds the literature workflow with Fieldwork's own modules, files the border workflow beside it, and runs both before writing |
| `provenance.json` | What was run, when, and with which versions |

## Licence

The repository's own files are CC0-1.0. Each input keeps its own licence; see NOTICE.txt. The project file and
`data/border-facilities-workflow.json.gz` hold OpenStreetMap data (DR Congo's provinces and the health facilities),
so both are distributed under the Open Database License 1.0.
