import { validateNetworkConnectivity } from "../backend/verifications.js";

(async () => {
    const result = await validateNetworkConnectivity();
    console.log(result);
})();