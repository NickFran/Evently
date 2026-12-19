import "dotenv/config";
import { Router } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as security from "../dist/backend/security.js";
import * as db from "../dist/backend/DB.js";

const publicPath = fileURLToPath(new URL("../public", import.meta.url));
const router = Router();





// Authentication Routes
router.post('/api/v1/auth/register', (req, res) => {
    // SANITIZATION & VALIDATION GUARD
    const result = security.registerSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            ok: false,
            message: "Credentials are invalid.",
        });
    }
    
    // Destructure safe input
    const { email, username, user_password } = result.data;

    // Is the email already registered? (This would typically involve a database check)
    db.doesEmailAlreadyExist(email).then(emailExists => {
        if (emailExists) {
            return res.status(400).json({
                ok: false,
                message: "Email is already registered.",
            });
        }
    });

    // Is the username already taken? (This would typically involve a database check)
    db.doesUsernameAlreadyExist(username).then(usernameExists => {
        if (usernameExists) {
            return res.status(400).json({
                ok: false,
                message: "Username is already taken.",
            });
        }
    });

    // hash the password (This would typically involve our security.js hashing functions)
    const hashedPassword = await security.hashPassword(user_password);

    // Store the new user in the database (This would typically involve our DB.js)


    res.status(200).json({ ok: true, message: "Credentials are valid." });
});

router.post('api/v1/auth/login', (req, res) => {

});

router.post('api/v1/auth/logout', (req, res) => {

});

//Accounts
router.get('api/v1/users/me', (req, res) => {

});

router.patch('api/v1/users/me', (req, res) => {

});

router.get('api/v1/users/:id', (req, res) => {

});





router.get(/.*/, (req, res) => {
    res.sendFile(path.join(publicPath, '..' , "index.html")); // Serve the main index.html file for all fallback routes
});

export default router;