console.log("[Preload]");
//import * as verifications from "./dist/backend/verifications.js";

export async function verifyStartup() {
    console.log("[Preload] Verifying startup...");

	let verifications;
	try {
		verifications = await import("./dist/backend/verifications.js");
	} catch (cause) {
		throw new Error("Failed to load startup verifications.", { cause });
	}

	const checks = [
		{
			name: "Project resources",
			run: () => verifications.validateProjectResources(),
		},
		// Add future checks here; each should return an object with an `ok` boolean.
	];

	for (const check of checks) {
        console.log(`[Preload] Running check: ${check.name}`);
		const result = await check.run();

		if (!result.ok) {
			const error = new Error(`Startup check failed: ${check.name}`);
			console.error(error.message);
			console.error(result);
			throw error;
		}
        console.log(`[Preload] Check passed: ${check.name}`);
	}

    return true;
}

