import fs from "fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const bytes = fs.readFileSync(input + "/" + name);
for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    bytes[i] = byte ^ 32;
  }
}
fs.writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), bytes);
