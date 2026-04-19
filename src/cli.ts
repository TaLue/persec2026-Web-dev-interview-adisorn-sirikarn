import * as readline from "readline";
import { isValidBrackets } from "./q1-brackets";
import { naturalSort } from "./q2-natural-sort";
import { autocomplete } from "./q3-autocomplete";
import { toRoman, fromRoman } from "./q4-roman-numerals";
import { sortDigitsDesc } from "./q5-sort-digits";
import { tribonacci } from "./q6-tribonacci";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: process.stdin.isTTY,
});

const inputQueue: string[] = [];
let resolveNext: ((value: string) => void) | null = null;

rl.on("line", (line) => {
  if (resolveNext) {
    const fn = resolveNext;
    resolveNext = null;
    fn(line);
  } else {
    inputQueue.push(line);
  }
});

function ask(question: string): Promise<string> {
  process.stdout.write(question);
  return new Promise((resolve) => {
    if (inputQueue.length > 0) {
      const line = inputQueue.shift()!;
      if (!process.stdin.isTTY) process.stdout.write(line + "\n");
      resolve(line);
    } else {
      resolveNext = resolve;
    }
  });
}

function printDivider() {
  console.log("─".repeat(50));
}

function printMenu() {
  console.log("\n╔══════════════════════════════════════╗");
  console.log("║    Pre-Interview TypeScript CLI      ║");
  console.log("╠══════════════════════════════════════╣");
  console.log("║  1. Bracket Matching                 ║");
  console.log("║  2. Natural Sort                     ║");
  console.log("║  3. Autocomplete                     ║");
  console.log("║  4. Roman Numerals                   ║");
  console.log("║  5. Sort Digits Descending           ║");
  console.log("║  6. Tribonacci                       ║");
  console.log("║  0. Exit                             ║");
  console.log("╚══════════════════════════════════════╝");
}

async function runQ1() {
  printDivider();
  console.log("Q1: Bracket Matching");
  console.log('ใส่ตัวอักษรได้เฉพาะ ( ) [ ] { }  เช่น "([{}])"');
  const input = await ask("Input: ");
  const result = isValidBrackets(input);
  console.log('\nผลลัพธ์: ' + result);
}

async function runQ2() {
  printDivider();
  console.log("Q2: Natural Sort");
  console.log('ใส่ค่าคั่นด้วย comma  เช่น "TH19,SG20,TH2"');
  const input = await ask("Input array: ");
  const arr = input.split(",").map((s) => s.trim()).filter(Boolean);
  const result = naturalSort(arr);
  console.log('\nInput:  [' + arr.join(", ") + ']');
  console.log('Result: [' + result.join(", ") + ']');
}

async function runQ3() {
  printDivider();
  console.log("Q3: Autocomplete");
  const search = await ask("Search term: ");
  const itemsRaw = await ask('Items (คั่นด้วย comma เช่น "Mother,Think,Worthy,Apple"): ');
  const items = itemsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  const maxRaw = await ask("Max results: ");
  const maxResult = parseInt(maxRaw, 10);
  if (isNaN(maxResult)) { console.log("maxResult ต้องเป็นตัวเลข"); return; }
  const result = autocomplete(search, items, maxResult);
  console.log('\nResult: [' + result.join(", ") + ']');
}

async function runQ4() {
  printDivider();
  console.log("Q4: Roman Numerals");
  console.log("  a. Int -> Roman");
  console.log("  b. Roman -> Int");
  const mode = await ask("เลือก (a/b): ");
  if (mode.toLowerCase() === "a") {
    const input = await ask("ใส่ตัวเลข (เช่น 1989): ");
    const num = parseInt(input, 10);
    if (isNaN(num)) { console.log("ต้องเป็นตัวเลข"); return; }
    console.log('\nผลลัพธ์: ' + toRoman(num));
  } else if (mode.toLowerCase() === "b") {
    const input = await ask("ใส่ Roman Numeral (เช่น MCMLXXXIX): ");
    console.log('\nผลลัพธ์: ' + fromRoman(input.trim()));
  } else {
    console.log("เลือกได้เฉพาะ a หรือ b");
  }
}

async function runQ5() {
  printDivider();
  console.log("Q5: Sort Digits Descending");
  const input = await ask("ใส่ตัวเลข (เช่น 3008): ");
  const num = parseInt(input, 10);
  if (isNaN(num) || num <= 0) { console.log("ต้องเป็น positive integer"); return; }
  console.log('\nผลลัพธ์: ' + sortDigitsDesc(num));
}

async function runQ6() {
  printDivider();
  console.log("Q6: Tribonacci");
  const startRaw = await ask("ค่าเริ่มต้น 0-3 ตัว คั่นด้วย comma (หรือ Enter เพื่อใช้ []): ");
  const start = startRaw.trim()
    ? startRaw.split(",").map((s) => parseInt(s.trim(), 10))
    : [];
  if (start.some(isNaN)) { console.log("ค่าใน start ต้องเป็นตัวเลขทั้งหมด"); return; }
  if (start.length > 3) { console.log("start มีได้สูงสุด 3 ตัว"); return; }
  const nRaw = await ask("จำนวนผลลัพธ์ที่ต้องการ (รวม start): ");
  const n = parseInt(nRaw, 10);
  if (isNaN(n) || n < 0) { console.log("n ต้องเป็น non-negative integer"); return; }
  const result = tribonacci(start, n);
  console.log('\nผลลัพธ์: [' + result.join(", ") + ']');
}

async function main() {
  console.log("\nยินดีต้อนรับสู่ Pre-Interview TypeScript CLI 🎉");
  while (true) {
    printMenu();
    const choice = await ask("\nเลือกข้อ (0-6): ");
    try {
      switch (choice.trim()) {
        case "1": await runQ1(); break;
        case "2": await runQ2(); break;
        case "3": await runQ3(); break;
        case "4": await runQ4(); break;
        case "5": await runQ5(); break;
        case "6": await runQ6(); break;
        case "0":
          console.log("\nBye! 👋");
          rl.close();
          process.exit(0);
        default:
          console.log("กรุณาเลือก 0-6");
      }
    } catch (err) {
      console.log('Error: ' + (err as Error).message);
    }
  }
}

main();
