import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const snapshot = JSON.parse(await readFile(resolve(root, 'data/snapshot-2026-12-26.json'), 'utf8'));
const csvText = await readFile(resolve(root, 'data/hsk-3-0-distribution.csv'), 'utf8');

const lines = csvText.trim().split(/\r?\n/);
assert.equal(lines[0], 'band,clec_nov_2025_cumulative_words,total_episodes,share_pct,video_episodes,podcast_episodes');
const rows = lines.slice(1).map(line => {
  const [band, cumWords, total, share, video, podcast] = line.split(',');
  return {
    band,
    clec_nov_2025_cumulative_words: Number(cumWords),
    total_episodes: Number(total),
    share_pct: Number(share),
    video_episodes: Number(video),
    podcast_episodes: Number(podcast),
  };
});

assert.equal(rows.length, 7);
assert.deepEqual(rows, snapshot.hsk_distribution);

let sumTotal = 0;
let sumVideos = 0;
let sumPodcasts = 0;
let sumShare = 0;
for (const row of rows) {
  assert.equal(row.video_episodes + row.podcast_episodes, row.total_episodes, `${row.band} video+podcast mismatch`);
  const computedShare = Math.round((row.total_episodes / snapshot.episodes.total) * 1000) / 10;
  assert.equal(row.share_pct, computedShare, `${row.band} share_pct mismatch`);
  sumTotal += row.total_episodes;
  sumVideos += row.video_episodes;
  sumPodcasts += row.podcast_episodes;
  sumShare += row.share_pct;
}

assert.equal(sumTotal, snapshot.episodes.total);
assert.equal(sumVideos, snapshot.episodes.videos);
assert.equal(sumPodcasts, snapshot.episodes.podcasts);
assert.equal(sumVideos + sumPodcasts, snapshot.episodes.total);
assert.equal(Math.round(sumShare * 10) / 10, 100.0);
assert.equal(
  snapshot.dictionary.tier_a_indexable_words + snapshot.dictionary.tier_b_other_words,
  snapshot.dictionary.unique_headwords
);

console.log(
  `OK: ${sumTotal} episodes (${sumVideos} videos, ${sumPodcasts} podcasts), ${snapshot.graded_reading.books} books (${snapshot.graded_reading.chapters} chapters), ${snapshot.dictionary.unique_headwords} headwords (${snapshot.dictionary.tier_a_indexable_words} Tier A).`
);
