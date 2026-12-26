const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "dist");

fs.mkdirSync(outputDirectory, { recursive: true });

for (const fileName of ["server.js", "package.json", "package-lock.json"]) {
  fs.copyFileSync(
    path.join(projectRoot, fileName),
    path.join(outputDirectory, fileName),
  );
}
