# Ebola in DR Congo: mining sites and fruit bats

A worked example for [Fieldwork](https://github.com/digital-twin-ph/fieldwork). **In preparation: no data and no
project yet.**

*What this example asks, in a sentence: to be written by the example's author.*

## Inputs, and where each stands

| Input | Source | Licence | State |
| --- | --- | --- | --- |
| Mining and mineral facilities | U.S. Geological Survey, Minerals Yearbook table of Africa's major mineral facilities: 1,592 facilities, 49 in DR Congo, locations in degrees, minutes and seconds | to confirm (USGS publications are generally public domain) | read, not yet added |
| Bat occurrence records | Monadjem et al. (2024), *African bat database: curated data of occurrences, distributions and conservation metrics for sub-Saharan bats*, Scientific Data 11:1309, [doi:10.1038/s41597-024-04170-7](https://doi.org/10.1038/s41597-024-04170-7): 17,285 records of 266 species, decimal degrees | CC BY 4.0, as stated on its figshare record | to be fetched on first use from the authors' copy, not copied here |
| Ebola outbreak and spillover locations | open sources to choose | to confirm | not chosen |
| Boundaries, population | geoBoundaries, WorldPop, through Fieldwork's own steps | as each states | — |

## What was found in the mining table

The table gives each location twice: in degrees, minutes and seconds, and in decimal degrees. Read with Fieldwork's
reader for degrees, minutes and seconds, 582 of 652 rows that carry both agree exactly and 13 more within rounding.
57 disagree, almost all in the table's own decimal columns, among them one DR Congo site whose two columns put it on
opposite sides of the equator. Six values cannot be read as written, and seven state no hemisphere. These are kept as
the table has them.

## Licence

The repository's own files are CC0-1.0. Each input keeps its own licence; see NOTICE.txt.
