// THE FIELDWORK PROJECT, ITS FIRST WORKFLOW: the literature on Ebola, bats and mining, found with Find literature for
// each term and counted with Fieldwork's table steps. The practitioner, 2026-11-29: "For our DRC ebola worked example we
// can include the find literature workflow as a test of the widgets."
//
// Built with Fieldwork's own modules, as the other worked examples are: the search kept by scripts/search.mjs, each
// workflow's inventory by syncProjectManifest, and every workflow run headless by executeWorkflow before the file is
// written.
//
// node scripts/build_project.mjs <a Fieldwork checkout, built>
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync, gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {join, dirname} from 'node:path';

const [fieldwork] = process.argv.slice(2);
if (!fieldwork) throw new Error('Give the path of a built Fieldwork checkout.');
const from = path => import(pathToFileURL(join(fieldwork, 'build', path)).href);
const {syncProjectManifest} = await from('project-manifest.js');
const {executeWorkflow, validateWorkflow} = await from('core.js');
const {decide, classify, readClasses} = await from('appraise-works.js');
const root = join(dirname(new URL(import.meta.url).pathname), '..');

const search = JSON.parse(gunzipSync(readFileSync(join(root, 'data', 'search.json.gz')))).search;
const lines = readFileSync(join(root, 'data', 'terms.csv'), 'utf8').trim().split('\n').slice(1).map(l => l.split(','));
const terms = {kind: 'data-table', keys: ['concept', 'term'], valueField: 'n', rows: lines.map(([concept, term]) => ({key: {concept, term}, value: null})),
  rowCount: lines.length, missingValueCount: lines.length, source: {filename: 'terms.csv'}};

const project = 'drc-ebola-2026';
let next = 0;
const id = type => `${type}-${1798000000000 + (next++) * 1000}`;
const edge = (a, b, port) => ({id: `e-${1798000000000 + (next++) * 1000}`, from: a, to: b, port});

const t = {type: 'table_input', id: id('table_input'), x: 40, y: 40, params: {label: 'Search terms', keys: ['concept', 'term'], valueField: 'n', data: terms}};
const lit = {type: 'find_literature_for_terms', id: id('find_literature_for_terms'), x: 340, y: 40, params: {label: 'Ebola, bats and mining, 2014 to 2024',
  conceptColumn: 'concept', termColumn: 'term', sources: ['openalex', 'europe-pmc', 'pmc'], years: {from: 2014, to: 2024}, search: {items: [search]}}};
// ONE WORK, ONE ROW: rows sharing a title, case and punctuation set aside, compared on year, journal and DOI; none merges
// by itself, every pair waits for the reader under Review pairs.
const dedup = {type: 'deduplicate_records', id: id('deduplicate_records'), x: 340, y: 300, params: {label: 'One row per work', format: 'table',
  blockColumns: ['title'], blockMatch: 'folded', compareColumns: ['year', 'journal', 'doi'], nameMatch: 'exact', decisions: []}};
const venues = {type: 'group_table', id: id('group_table'), x: 640, y: 40, params: {label: 'Works in each venue', by: ['venue_type', 'work_type', 'issn', 'journal'], aggregate: 'count'}};
const venuesOut = {type: 'table_output', id: id('table_output'), x: 940, y: 40, params: {label: 'Works in each venue'}};
const years = {type: 'group_table', id: id('group_table'), x: 640, y: 300, params: {label: 'Works each year', by: ['year'], aggregate: 'count'}};
const chart = {type: 'chart_output', id: id('chart_output'), x: 940, y: 300, params: {label: 'Works each year', chartTitle: 'Ebola, bats and mining, works each year'}};
const appraise = {type: 'appraise_works', id: id('appraise_works'), x: 640, y: 560, params: {label: 'Appraise works', classMode: 'multiple'}};
const countries = {type: 'appraised_works_table', id: id('appraised_works_table'), x: 940, y: 560, params: {label: 'Countries of works', mart: 'countries'}};
const byCountry = {type: 'group_table', id: id('group_table'), x: 1240, y: 560, params: {label: 'Works in each country', by: ['country'], aggregate: 'count'}};
const countriesOut = {type: 'table_output', id: id('table_output'), x: 1540, y: 560, params: {label: 'Works in each country'}};
const workflow = {key: `${project}/w1`, document: {schema: 'fieldwork/workflow/1', name: 'What has been published on Ebola, bats and mining, where, and when?',
  nodes: [t, lit, dedup, venues, venuesOut, years, chart, appraise, countries, byCountry, countriesOut],
  edges: [edge(t.id, lit.id, 'terms'), edge(lit.id, dedup.id, 'records'), edge(dedup.id, venues.id, 'records'), edge(venues.id, venuesOut.id, 'table'),
    edge(dedup.id, years.id, 'records'), edge(years.id, chart.id, 'records'), edge(dedup.id, appraise.id, 'works'), edge(appraise.id, countries.id, 'works'),
    edge(countries.id, byCountry.id, 'records'), edge(byCountry.id, countriesOut.id, 'table')],
  projectId: project, workflowKey: `${project}/w1`}};

// A FEW WORKS APPRAISED, TO SHOW HOW (the practitioner, 2026-12-06: "Exercising this means giving a few examples within
// the worked example"). Seven works read on their title and abstract and decided, each with the review's criteria it met
// or failed, and classed by what it is about. A work can be about more than one thing here, so a work takes any number
// of classes. The term "mining" also finds data mining and genome mining: three of the seven are those, excluded. The
// rest of the works wait for the reader. Drafted for the practitioner's review, under the example's name.
const csvRows = text => text.trim().split('\n').map(line => { const out = []; let cell = '', q = false;
  for (let i = 0; i < line.length; i++) { const c = line[i];
    if (q) { if (c === '"' && line[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true; else if (c === ',') { out.push(cell); cell = ''; } else cell += c; }
  out.push(cell); return out; });
const [classKeys, ...classLines] = csvRows(readFileSync(join(root, 'data', 'work-classes.csv'), 'utf8'));
const classTable = {kind: 'data-table', keys: classKeys, valueField: 'n', rows: classLines.map(r => ({key: Object.fromEntries(classKeys.map((k, i) => [k, r[i] ?? ''])), value: null})),
  rowCount: classLines.length, missingValueCount: classLines.length, source: {filename: 'work-classes.csv'}};
const types = {type: 'table_input', id: id('table_input'), x: 340, y: 760, params: {label: 'What a work is about', keys: classKeys, valueField: 'n', data: classTable}};
const decisionsTable = {type: 'appraised_works_table', id: id('appraised_works_table'), x: 940, y: 820, params: {label: 'Decisions on works', mart: 'decisions'}};
const decisionsOut = {type: 'table_output', id: id('table_output'), x: 1240, y: 820, params: {label: 'Decisions on works'}};
const classesTable = {type: 'appraised_works_table', id: id('appraised_works_table'), x: 940, y: 1080, params: {label: 'Classes of works', mart: 'classes'}};
const classesOut = {type: 'table_output', id: id('table_output'), x: 1240, y: 1080, params: {label: 'Classes of works'}};
workflow.document.nodes.push(types, decisionsTable, decisionsOut, classesTable, classesOut);
workflow.document.edges.push(edge(types.id, appraise.id, 'classes'), edge(appraise.id, decisionsTable.id, 'works'), edge(decisionsTable.id, decisionsOut.id, 'table'),
  edge(appraise.id, classesTable.id, 'works'), edge(classesTable.id, classesOut.id, 'table'));
const by = {name: 'Fieldwork worked example'};
const read = [
  ['10.1001/amajethics.2024.109', 'include', ['domain', 'exposure', 'setting'], ['bat_reservoir', 'mining_exposure']],
  ['10.7554/elife.04395', 'include', ['domain', 'setting'], ['ebola', 'bat_reservoir']],
  ['openalex:W2765340839', 'include', ['domain', 'exposure'], ['ebola', 'mining_exposure']],
  ['10.24189/ncr.2018.006', 'include', ['population', 'setting'], ['bat_reservoir']],
  ['10.1038/s41467-024-46226-7', 'exclude', ['domain'], ['other_filovirus', 'bat_reservoir']],
  ['10.3389/fimmu.2024.1383753', 'exclude', ['exposure'], ['ebola', 'not_on_topic']],
  ['10.3390/v7112906', 'exclude', ['domain', 'exposure'], ['not_on_topic']],
];
const known = readClasses(classTable).classes;
let appraisal, minute = 0;
for (const [work, decision, reasons, classes] of read) {
  if (!search.works.some(w => w.key === work)) throw new Error(`${work} is not in the kept search.`);
  const at = `2026-12-06T12:${String(minute++).padStart(2, '0')}:00.000Z`;
  appraisal = decide(appraisal, {work, stage: 'title-abstract', decision, reasons}, by, at);
  appraisal = classify(appraisal, {work, classes}, by, at, {mode: 'multiple', known});
}
appraise.params.appraisal = appraisal;

// HEALTH FACILITIES NEAR THE BORDER WITH SOUTH SUDAN (the practitioner, 2026-12-21: "Can add that workflow to the Ebola
// example"). Built through Fieldwork's interface, not here: tests/ebola-border-facilities-from-scratch.browser.mjs lays
// out the steps, enters every input through its dialog, runs it and exports data/border-facilities-workflow.json.gz.
// This only files it in the project, beside the literature.
const border = JSON.parse(gunzipSync(readFileSync(join(root, 'data', 'border-facilities-workflow.json.gz'))).toString('utf8'));
const borderWorkflow = {key: `${project}/w2`, document: {...border, projectId: project, workflowKey: `${project}/w2`}};

const bundle = {schema: 'fieldwork/project-document/1', exportedAt: new Date().toISOString(), project: {schema: 'fieldwork/project/2', id: project,
  name: 'Ebola in DR Congo: mining sites and fruit bats', subject: 'The literature on Ebola, bats and mining: which venues, how many a year, and the countries of its authors’ institutions; and the health facilities near the border with South Sudan',
  workflows: [workflow.key, borderWorkflow.key], createdAt: '2026-12-06T00:00:00.000Z', changedAt: new Date().toISOString()}, workflows: [workflow, borderWorkflow]};

syncProjectManifest(workflow.document, true);
validateWorkflow(workflow.document);
const t0 = Date.now();
const run = await executeWorkflow(structuredClone(workflow.document), async () => []);
const failed = run.unfinished?.length ? run.unfinished.map(u => `${u.nodeId}: ${u.message}`).join('; ') : '';
if (failed) throw new Error(`${workflow.document.name}: ${failed}`);
console.log(`ran in ${Date.now() - t0} ms: ${workflow.document.name}`);
for (const r of run.receipts) if (r.method && /deduplicate|group_table|appraise|appraised/.test(r.nodeId)) console.log(`  ${r.nodeId}: ${r.method.slice(0, 300)}`);
validateWorkflow(borderWorkflow.document);
const areas = borderWorkflow.document.nodes.filter(n => n.type === 'study_area').map(n => n.id);
const ranBorder = await executeWorkflow(structuredClone(borderWorkflow.document),
  async () => areas.map(id => ({subject: `urn:fieldwork:area:${id}`, predicate: 'urn:fieldwork:readyForSpatialAnalysis', object: 'true'})));
const borderFailed = ranBorder.unfinished?.length ? ranBorder.unfinished.map(u => `${u.nodeId}: ${u.message}`).join('; ') : '';
if (borderFailed) throw new Error(`${borderWorkflow.document.name}: ${borderFailed}`);
console.log(`ran: ${borderWorkflow.document.name}`);
const text = JSON.stringify(bundle);
writeFileSync(join(root, 'fieldwork-project.json.gz'), gzipSync(text));
console.log(`wrote fieldwork-project.json.gz: ${bundle.workflows.length} workflows, ${(text.length / 1e6).toFixed(1)} MB as JSON`);
