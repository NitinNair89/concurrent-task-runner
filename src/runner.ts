const runTasks = async <T>(
	tasks: Array<() => Promise<T>>,
	MAX_CONCURRENT_TASKS: number,
	MAX_RETRY_COUNT: number,
) => {
	console.info(
		"Task runner initiated at",
		new Intl.DateTimeFormat("en-US", {
			dateStyle: "full",
			timeStyle: "full",
		}).format(new Date()),
	);

	let runningCount = 0;
	let taskIndex = 0;

	function startNextTask() {
		while (runningCount < MAX_CONCURRENT_TASKS && taskIndex < tasks.length) {
			const task = tasks[taskIndex];
			if (!task) return;
			runningCount++;
			taskIndex++;

			runWithRetry(task);
		}
	}

	function runWithRetry(task: () => Promise<T>) {
		let attempts = 0;

		function run() {
			task()
				.then(() => {
					runningCount--;
					startNextTask();
				})
				.catch(() => {
					attempts++;
					if (attempts <= MAX_RETRY_COUNT) {
						run();
					} else {
						runningCount--;
						startNextTask();
					}
				});
		}

		run();
	}

	startNextTask();
};

export { runTasks };
