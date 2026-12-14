// wrangler tail --sampling-rate 0 is silently ignored.
// The two pieces below are copied from packages/wrangler/src/tail/filters.ts on main
// (the samplingRate check in translateCLICommandToFilterMessage, and parseSamplingRate),
// with UserError replaced by Error. Run with: node repro.ts   (Node 22.18+ or 24+)

function parseSamplingRate(sampling_rate: number) {
	if (sampling_rate <= 0 || sampling_rate >= 1) {
		throw new Error(
			"A sampling rate must be between 0 and 1 in order to have any effect."
		);
	}
	return { sampling_rate };
}

function translateCLICommandToFilterMessage(cliFilters: { samplingRate?: number }) {
	const apiFilters: unknown[] = [];
	if (cliFilters.samplingRate) {
		apiFilters.push(parseSamplingRate(cliFilters.samplingRate));
	}
	return { filters: apiFilters };
}

for (const rate of [0.25, -5, 10, 0]) {
	const label = `--sampling-rate ${rate}`.padEnd(22);
	try {
		console.log(label, JSON.stringify(translateCLICommandToFilterMessage({ samplingRate: rate })));
	} catch (error) {
		console.log(label, "error:", (error as Error).message);
	}
}
