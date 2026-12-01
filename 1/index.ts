import fs from "fs";

const nums = fs
    .readFileSync("./input.txt")
    .toString()
    .split("\n")
    .map((n) => parseInt(n));

const counts: { [key: number]: number } = {};
for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (!num) continue;

    if (counts[num]) {
        counts[num]++;
    } else {
        counts[num] = 1;
    }
}
const sorted = Object.entries(counts)
    .sort((a, b) => a[1] - b[1])
    // .sort((a, b) => b[1] - a[1]) // part 1
    .map((entry) => entry[0])
    .slice(0, 3);

console.log(sorted);
console.log(sorted[0] * sorted[1] * sorted[2]);
