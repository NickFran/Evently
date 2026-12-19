import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as networking from "./networking.js";
import {
  doesFileExist,
  doesDirectoryExist,
  readJSONFile
} from "./fileHandle.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultProjectRoot = path.resolve(__dirname, "../..");

const criticalResources = readJSONFile(path.join(defaultProjectRoot, "criticalResources.json"));
const {
    configFiles, 
    criticalDirs, 
    ignoredButdependentDirs, 
    ignoredButdependentFiles
} = criticalResources;

interface StartupCheckResult {
    ok: boolean;
    missing_configFiles: string[];
    missing_criticalDirs: string[];
  missing_ignoredButdependentDirs: string[];
  missing_ignoredButdependentFiles: string[];
}

interface NetworkCheckResult {
    ok: boolean;
    internetReachable: boolean;
    storageServerResponds: boolean;
    postgreSQLResponds: boolean;
}

export function validateProjectResources(): StartupCheckResult {
    const missing_configFiles = configFiles.filter(
        (file: string) => !doesFileExist(path.join(defaultProjectRoot, file))
    );
    const missing_criticalDirs = criticalDirs.filter(
        (dir: string) => !doesDirectoryExist(path.join(defaultProjectRoot, dir))
    );
    const missing_ignoredButdependentDirs = ignoredButdependentDirs.filter(
        (dir: string) => !doesDirectoryExist(path.join(defaultProjectRoot, dir))
    );
    const missing_ignoredButdependentFiles = ignoredButdependentFiles.filter(
        (file: string) => !doesFileExist(path.join(defaultProjectRoot, file))
    );

    return {
        ok: missing_configFiles.length === 0 && missing_criticalDirs.length === 0 && missing_ignoredButdependentDirs.length === 0 && missing_ignoredButdependentFiles.length === 0,
        missing_configFiles,
        missing_criticalDirs,
        missing_ignoredButdependentDirs,
        missing_ignoredButdependentFiles
    };
}

export async function validateNetworkConnectivity(): Promise<NetworkCheckResult> {
    const internetReachable = await isInternetReachable();
    const storageServerResponds = await doesStorageServerRespond();
    const postgreSQLResponds = await doesPostgreSQLRespond();

    return {
        ok: internetReachable && storageServerResponds && postgreSQLResponds,
        "internetReachable": internetReachable,
        "storageServerResponds": storageServerResponds,
        "postgreSQLResponds": postgreSQLResponds
    };
}

export async function doesStorageServerRespond(): Promise<boolean> {
    return await networking.isEndpointReachable("https://127.0.0.1:1070");
}

export async function doesPostgreSQLRespond(): Promise<boolean> {
    return await networking.isEndpointReachable(`https://${process.env.POSTGRES_IP}:${process.env.POSTGRES_PORT}`);
    // NESURE THIS IS ACTUALLY HOW YOU TEST THE POSTGRESQL CONNECTION
}

export async function isInternetReachable(): Promise<boolean> {
        return await networking.isEndpointReachable("https://dns.google/");
}