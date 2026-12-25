# Final verdict: the 10-round logo climb

Date: 2026-12-25. **The round 08 champion stays.** Four of the ten rounds were promoted (01, 02, 04 and 08); rounds 03, 05, 06, 07, 09 and 10 kept the incumbent.

## Audit of rounds 01 to 10

Each round has notes ([rounds/](rounds/)), a sheet, one folder per challenger, blind scores for every challenger and for the champion on the same sheet, and a verdict. Checked on 2026-12-25 with a one-off script:

- Every score in the round tables matches [scoreboard.json](scoreboard.json), and every total is the sum of its criteria.
- Every verdict follows the [promotion rule](README.md#promotion-rule).
- Every file of `rounds/round-08/i-virgole-corte/` is identical in `champion/`.

The script cannot prove that a past judge was blind; that rests on the round notes.

## Blind re-score: round 00 against the final champion

Three fresh judges, one sheet each ([a](rounds/final/00-a.png), [b](rounds/final/00-b.png), [c](rounds/final/00-c.png)). Figures are means of the three.

| Criterion (max) | Round 00 | Champion (round 08) | Gain |
| --- | ---: | ---: | ---: |
| Distinctiveness (20) | 5.7 | 15.3 | +9.7 |
| Reads as salmon and filet (15) | 8.3 | 8.0 | -0.3 |
| Silhouette at 16 and 32 px (15) | 4.7 | 12.3 | +7.7 |
| Geometry (15) | 8.0 | 12.7 | +4.7 |
| Wordmark (15) | 6.7 | 12.0 | +5.3 |
| Character (10) | 3.0 | 7.7 | +4.7 |
| Versions (10) | 1.7 | 10.0 | +8.3 |
| **Total (100)** | **38** (38, 40, 36) | **78** (77, 79, 78) | **+40** |

The improvement is in distinctiveness, small sizes, one-colour use, lettering, geometry and character. **It is not in reading as salmon and filet**: the champion is a salmon steak, and every judge said it is not a filet.

The round 00 folder has no one-colour file, so the harness forced it to one ink, which fills its tile solid.

## Against every earlier champion

The rule was set before judging: the champion stays only if its total is higher than each earlier champion on the same sheet (the mean, for round 00). One judge per sheet for rounds 01, 02 and 04.

| Earlier champion | Its total | Final champion | Margin | Sheet |
| --- | ---: | ---: | ---: | --- |
| Round 00 placeholder | 38 | 78 | +40 | above |
| Round 01 `a-effe` | 57 | 69 | +12 | [01.png](rounds/final/01.png) |
| Round 02 `c-darne` | 58 | 70 | +12 | [02.png](rounds/final/02.png) |
| Round 04 `c-taglio` | 68 | 69 | +1 | [04.png](rounds/final/04.png) |

It beats all four, so nothing is restored.

## Limits

- **The lead over round 04 is 1 point, which is within judge noise.** On this sheet the round 04 solid mark scored 4 points higher at 16 and 32 px and 2 higher on versions. In [round 08](rounds/08.md), a different judge put the champion 13 ahead.
- Totals move between judges. The champion scored 70 in round 08 and 69 to 79 here, so do not read 78 as a rise from 70. Neither reaches the 85 target.
- Judges are subagents of the model that drew the designs: blind to the key, not independent of its taste.
- No trademark search has been done. Do one before launch, including a comparison with the Open Source Initiative keyhole logo, which a round 10 judge raised.
