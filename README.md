# Node Concurrent Task Runner

A production-style **concurrent task runner for Node.js** with **hard concurrency limits, deterministic retries, and terminal-state guarantees**.

This project simulates real-world backend behavior such as API failures, retry orchestration, and controlled parallel execution — the same patterns used in **job queues, worker pools, and microservice task processors**.

---

## Features

- Hard concurrency cap (`MAX_CONCURRENT_TASKS`)
- Deterministic retry policy (`MAX_RETRY_COUNT`)
- Zero duplicate in-flight tasks
- Terminal state enforcement (success or exhaustion)
- Instrumented runtime logs with task IDs and durations

---

## How to run

1. Clone this repo
2. In the terminal, type `npm install` and hit the Enter key
3. In the terminal type `npm start` and hit the Enter key

---

## Architecture Overview

### Task Contract

A task is a **function that returns a promise**, not a promise itself.

This allows:

- Safe retries
- Clean re-execution
- No stale promise reuse

---

### Fake API Simulator

Used to model real backend conditions: latency, failures, and retry behavior.

---

### Task Runner API

Guarantees:

- Never exceeds concurrency limit
- Retries are serialized per task
- Tasks cannot exist twice in-flight
- Every task reaches a terminal state

---

## Example Usage

```javascript
const taskA = () => fakeApi("A", 1000, true);
const taskB = () => fakeApi("B", 1000, false);

const tasks = [taskA, taskB];

runTasks(tasks, 2, 2);
```

---

## Sample Output

```
STARTING Task ID: A
STARTING Task ID: B
SUCCEEDED Task ID: A | Duration 1003ms
FAILED Task ID: B | Duration 1001ms
STARTING Task ID: B
FAILED Task ID: B | Duration 1000ms
```

---

## Why This Matters

This architecture maps directly to:

- Background job systems
- API batch processors
- Message queue workers
- Microservice orchestration layers
- Event-driven pipelines

---

## Tech Stack

- Node.js
- TypeScript
