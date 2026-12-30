import fs from "fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/[A-Za-z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase()
);
fs.writeFileSync("/output/" + name.replace(".in", ".out"), swapped);
