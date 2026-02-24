// index.ts
// Call Center simulation using a Queue (FIFO)
// Data Structures - 4th Semester

import { Queue } from "./Queue";
import { Call } from "./Call";

const callQueue = new Queue<Call>();
let callIdCounter = 1;

function printSeparator() {
  console.log("--------------------------------------------------");
}

function addCall(clientName: string, reason: string, waitTime: number) {
  const newCall: Call = {
    id: callIdCounter,
    clientName: clientName,
    reason: reason,
    waitTime: waitTime,
  };
  callQueue.enqueue(newCall);
  callIdCounter++;
  console.log(`[ENQUEUE] Call #${newCall.id} added - Client: ${clientName} | Reason: ${reason}`);
}

function attendNextCall() {
  if (callQueue.isEmpty()) {
    console.log("[INFO] No calls in queue right now.");
    return;
  }

  const call = callQueue.dequeue();
  if (call) {
    console.log(`[DEQUEUE] Attending call #${call.id} - Client: ${call.clientName}`);
    console.log(`          Reason: ${call.reason} | Est. wait time: ${call.waitTime}s`);
  }
}

function showQueueStatus() {
  console.log(`\n[QUEUE STATUS]`);
  console.log(`  Total calls waiting: ${callQueue.size()}`);

  if (callQueue.isEmpty()) {
    console.log("  Queue is empty.");
    return;
  }

  const first = callQueue.front();
  const last = callQueue.rear();

  console.log(`  Next to attend (front): ${first?.clientName} - ${first?.reason}`);
  console.log(`  Last in line (rear):    ${last?.clientName} - ${last?.reason}`);

  console.log("\n  Full queue:");
  const allCalls = callQueue.toArray();
  allCalls.forEach((call, index) => {
    console.log(`  [${index + 1}] #${call.id} | ${call.clientName} | ${call.reason} | ${call.waitTime}s`);
  });
}

// ---- Simulation ----

console.log("=== CALL CENTER SIMULATION ===");
console.log("Using Queue (FIFO) - First In, First Out\n");

printSeparator();
console.log("Adding incoming calls...\n");

addCall("Laura Mendez",   "Technical Support",  25);
addCall("Carlos Rivera",  "Billing Issue",       15);
addCall("Sofia Torres",   "New Contract",        30);
addCall("James Ortiz",    "Complaint",           20);
addCall("Maria Gomez",    "General Info",        10);

printSeparator();
showQueueStatus();

printSeparator();
console.log("\nAttending calls one by one...\n");

attendNextCall();
attendNextCall();
attendNextCall();

printSeparator();
showQueueStatus();

printSeparator();
console.log("\nAdding 2 more calls...\n");

addCall("Pedro Suarez",  "Technical Support",  18);
addCall("Ana Castillo",  "Billing Issue",       22);

printSeparator();
showQueueStatus();

printSeparator();
console.log("\nClearing remaining calls...\n");

while (!callQueue.isEmpty()) {
  attendNextCall();
}

printSeparator();
showQueueStatus();

printSeparator();
console.log("\nSimulation finished.");
