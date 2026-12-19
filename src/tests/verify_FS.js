import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as fileHandle from "../../dist/backend/fileHandle.js";
import * as verifications from "../../dist/backend/verifications.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../..");

let result = verifications.validateProjectResources();
console.log(result);