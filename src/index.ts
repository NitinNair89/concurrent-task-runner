const task1 = () => fakeApi("1", 1000, true);
const task2 = () => fakeApi("2", 2000, false);
const task3 = () => fakeApi("3", 3000, true);
const task4 = () => fakeApi("4", 4000, false);
const task5 = () => fakeApi("5", 3000, true);
const task6 = () => fakeApi("6", 2000, false);
const task7 = () => fakeApi("7", 1000, true);
const task8 = () => fakeApi("8", 2000, false);
const task9 = () => fakeApi("9", 2000, true);
const task10 = () => fakeApi("10", 3000, false);
const task11 = () => fakeApi("11", 3000, true);

const tasks = [
	task1,
	task2,
	task3,
	task4,
	task5,
	task6,
	task7,
	task8,
	task9,
	task10,
	task11,
];

import { fakeApi } from "./fake-api";
import { runTasks } from "./runner";

const MAX_CONCURRENT_TASKS = 2;
const MAX_RETRY_COUNT = 1;

// Run two tasks concurrently, retry once if the task fails
runTasks(tasks, MAX_CONCURRENT_TASKS, MAX_RETRY_COUNT);
