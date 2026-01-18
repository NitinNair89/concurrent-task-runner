const fakeApi = (
	identifier: string,
	delayInMs: number,
	shouldSucceed: boolean,
): Promise<string> => {
	const start = Date.now();
	console.info(`STARTING Task ID: ${identifier}`);

	return new Promise((resolve, reject) => {
		setTimeout(() => {
			const end = Date.now();
			if (shouldSucceed) {
				console.log(
					`SUCCEEDED Task ID: ${identifier} | Duration (ms) ${end - start}`,
				);
				resolve(identifier);
			} else {
				console.error(
					`FAILED Task ID: ${identifier} | Duration (ms) ${end - start}`,
				);
				reject(new Error(`${identifier} failed`));
			}
		}, delayInMs);
	});
};

export { fakeApi };
