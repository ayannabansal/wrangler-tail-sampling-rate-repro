# wrangler tail --sampling-rate 0 is silently ignored

Minimal reproduction for a bug in `wrangler tail`.

`--sampling-rate -5` and `--sampling-rate 10` are rejected with
"A sampling rate must be between 0 and 1 in order to have any effect."
`--sampling-rate 0` is also outside that range, but it is accepted silently and no
sampling filter is sent, so every event is tailed.

## Run

```
node repro.ts
```

Needs Node 22.18+ (it runs the TypeScript file directly). No install step.

## Output

```
--sampling-rate 0.25   {"filters":[{"sampling_rate":0.25}]}
--sampling-rate -5     error: A sampling rate must be between 0 and 1 in order to have any effect.
--sampling-rate 10     error: A sampling rate must be between 0 and 1 in order to have any effect.
--sampling-rate 0      {"filters":[]}
```

`repro.ts` contains the two relevant pieces of
`packages/wrangler/src/tail/filters.ts` copied from `main`, so it runs without a
Cloudflare account.
