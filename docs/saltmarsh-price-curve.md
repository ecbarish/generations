# SS-G9 price-curve sensitivity

This is a read-only measurement of Saltmarsh boat prices. It does not change the game.

## How to run it

```
node tools/saltmarsh-price-curve.cjs
```

The script loads the live model, quotes the next boat at owned counts 0, 1, 10, 24, 25, 50 and 100, and checks that each quote matches `Idle.bulkCost`. It also prices the same base at growth 1.05 and 1.15, the usual band around the shared default of 1.07. It fails if a live quote is blocked, if a quote disagrees with the shared formula, if a price does not rise as the hull count grows, or if a later price sits outside the 1.05 to 1.15 band.

## What one run measured

One run on 2027-01-02. "Next" is the live price of the next boat. "Ten" is the live cost of buying ten at that count. The last two columns are the same base at the slower and faster growth rates.

### Rowboat, base 8, growth 1.07

| Owned | Next | Ten | Growth 1.05 | Growth 1.15 |
|---:|---:|---:|---:|---:|
| 0 | 8 | 110.53 | 8 | 8 |
| 1 | 8.56 | 118.27 | 8.4 | 9.2 |
| 10 | 15.74 | 217.43 | 13.03 | 32.36 |
| 24 | 40.58 | 560.66 | 25.8 | 229 |
| 25 | 43.42 | 599.9 | 27.09 | 263.35 |
| 50 | 235.66 | 3.26K | 91.74 | 8.67K |
| 100 | 6.94K | 95.91K | 1.05K | 9.39M |

### Sloop, base 120, growth 1.08

| Owned | Next | Ten | Growth 1.05 | Growth 1.15 |
|---:|---:|---:|---:|---:|
| 0 | 120 | 1.74K | 120 | 120 |
| 1 | 129.6 | 1.88K | 126 | 138 |
| 10 | 259.07 | 3.75K | 195.47 | 485.47 |
| 24 | 760.94 | 11.02K | 387.01 | 3.44K |
| 25 | 821.82 | 11.91K | 406.36 | 3.95K |
| 50 | 5.63K | 81.53K | 1.38K | 130.04K |
| 100 | 263.97K | 3.82M | 15.78K | 140.92M |

### Schooner, base 1800, growth 1.10

| Owned | Next | Ten | Growth 1.05 | Growth 1.15 |
|---:|---:|---:|---:|---:|
| 0 | 1.8K | 28.69K | 1.8K | 1.8K |
| 1 | 1.98K | 31.56K | 1.89K | 2.07K |
| 10 | 4.67K | 74.41K | 2.93K | 7.28K |
| 24 | 17.73K | 282.56K | 5.81K | 51.53K |
| 25 | 19.5K | 310.82K | 6.1K | 59.25K |
| 50 | 211.3K | 3.37M | 20.64K | 1.95M |
| 100 | 24.81M | 395.33M | 236.7K | 2.11B |

### Bark, base 28000, growth 1.08

| Owned | Next | Ten | Growth 1.05 | Growth 1.15 |
|---:|---:|---:|---:|---:|
| 0 | 28K | 405.62K | 28K | 28K |
| 1 | 30.24K | 438.07K | 29.4K | 32.2K |
| 10 | 60.45K | 875.71K | 45.61K | 113.28K |
| 24 | 177.55K | 2.57M | 90.3K | 801.5K |
| 25 | 191.76K | 2.78M | 94.82K | 921.73K |
| 50 | 1.31M | 19.02M | 321.09K | 30.34M |
| 100 | 61.59M | 892.28M | 3.68M | 32.88B |

At owned 0 the growth rate does not change the first price, because the first boat is just the base. After that, a 0.02 or 0.03 shift in growth moves late prices a long way. The schooner, at growth 1.10, is the steepest live curve. The rowboat, at 1.07, is the gentlest. The sloop and the bark share 1.08, so their later prices rise together from their different bases.

The game files were not edited. Current saves still load.
