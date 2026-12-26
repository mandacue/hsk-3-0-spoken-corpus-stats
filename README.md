# HSK 3.0 Spoken Mandarin Corpus Statistics

Aggregate, reproducible counts from [Mandacue](https://mandacue.com) summarizing how **2,484 spoken Mandarin episodes** (1,656 videos and 828 podcasts), **485 attributed creators**, **97 graded books** (629 chapters), and **57,184 dictionary headwords** distribute across the November 2025 CLEC HSK 3.0 syllabus (launched globally December 13, 2026).

This repository publishes **aggregate statistics only**. It contains zero third-party subtitles, transcripts, audio files, video files, copyrighted media, or creator personal contact details.

## Snapshot: 2026-12-26

| Band | CLEC Nov 2025 cumulative words | Total episodes | Share | Videos | Podcasts |
| --- | ---: | ---: | ---: | ---: | ---: |
| HSK 1 | 300 | 108 | 4.3% | 51 | 57 |
| HSK 2 | 500 | 204 | 8.2% | 127 | 77 |
| HSK 3 | 1,000 | 332 | 13.4% | 195 | 137 |
| HSK 4 | 2,000 | 472 | 19.0% | 368 | 104 |
| HSK 5 | 3,600 | 890 | 35.8% | 663 | 227 |
| HSK 6 | 5,400 | 367 | 14.8% | 186 | 181 |
| HSK 7+ | 11,000 | 111 | 4.5% | 66 | 45 |
| **Total** | | **2,484** | **100.0%** | **1,656** | **828** |

Additional corpus metrics captured on `2026-12-26`:

- **Attributed creators**: 485
- **Graded reading library**: 97 books / 629 chapters
- **Context dictionary** (manifest `2026-12-15T04:00:38.000Z`, purified Tier A deployed `2026-12-26`): 57,184 unique headwords, 58,382 senses, 7,740 purified indexable learner words (Tier A), 49,444 Tier B entries

## Key Observations

- **Beginner scarcity vs. intermediate density**: Only 12.6% of episodes (312 / 2,484) land at HSK 1 to 2, while HSK 4 to 5 alone account for 54.8% (1,362 / 2,484).
- **Modality shift at higher levels**: Podcasts contribute 52.8% of HSK 1 episodes (57 / 108) through slow learner shows, dip to 22.0% at HSK 4 (104 / 472) where vlogs dominate, and rebound to 49.3% at HSK 6 (181 / 367) as long-form native conversation podcasts rise.

## Files

- `data/snapshot-2026-12-26.json`: Full aggregate snapshot metadata and counts
- `data/hsk-3-0-distribution.csv`: 7-row CSV covering HSK 1 through HSK 7+
- `data/CHANGELOG.md`: Snapshot history
- `scripts/verify-totals.mjs`: Zero-dependency Node script verifying band sums, modality splits, and percentage consistency
- `CITATION.cff`: Machine-readable citation metadata

## Verify Locally

```bash
node scripts/verify-totals.mjs
```

## Methodology & Attribution

- Full HSK 3.0 corpus guide: [https://mandacue.com/guides/hsk-3-0-frequency](https://mandacue.com/guides/hsk-3-0-frequency)
- Platform overview and grading methodology: [https://mandacue.com/about](https://mandacue.com/about)
- Independence notice: Mandacue is an independent Mandarin Chinese learning platform unrelated to CLEC, any official HSK testing body, ShuoshuoChinese, or third-party creator channels.

## Limitations

- Band counts reflect Mandacue's curated catalog as of `2026-12-26`, not a random sample of all Mandarin media online.
- Episode-level HSK grades are estimated from vocabulary distribution and speech characteristics; individual lines can fall above or below an episode's overall band.
- Dictionary manifest counts (`2026-12-15`) slightly lag the live episode catalog (`2026-12-26`) until the next full shard rebuild.

## License

- Data files under `data/`: **CC BY 4.0** (attribution to `Mandacue`, `https://mandacue.com/guides/hsk-3-0-frequency`)
- Verification script under `scripts/`: **MIT**
