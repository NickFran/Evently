import fs from "node:fs";

function doesFileExist(filePath: string): boolean {
  return fs.existsSync(filePath);
}

function doesDirectoryExist(dirPath: string): boolean {
  return fs.existsSync(dirPath) && fs.lstatSync(dirPath).isDirectory();
}

function readFile(filePath: string): string {
  return fs.readFileSync(filePath, "utf-8");
}

function writeFile(filePath: string, content: string): void {
  fs.writeFileSync(filePath, content, "utf-8");
}

function listDirectoryFiles(dirPath: string): string[] {
  if (!doesDirectoryExist(dirPath)) return [];
  return fs.readdirSync(dirPath);
}

function readJSONFile(filePath: string): any {
  if (!doesFileExist(filePath)) return null;
  const content = readFile(filePath);
  try {
    return JSON.parse(content);
  } catch {
    return null;
  }
}

export { 
    doesFileExist,
    doesDirectoryExist,
    readFile,
    writeFile,
    listDirectoryFiles,
    readJSONFile
};