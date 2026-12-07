
/* IMPORT PACKAGES */

require("dotenv").config();

const { Pool } = require("pg");
const bcrypt = require("bcryptjs");


/* CHECK DATABASE CONNECTION */

if (!process.env.DATABASE_URL) {
    throw new Error("Add DATABASE_URL to .env first.");
}


/* CONNECT TO DATABASE */

const db = new Pool({
    connectionString: process.env.DATABASE_URL
});


/* CREATE TEST ACCOUNT */

async function createTestAccount() {

    try {

        const hashedPassword = await bcrypt.hash("test", 12);

        await db.query(
            `INSERT INTO users
                (username, email, password_hash)
             VALUES ($1, $2, $3)
             ON CONFLICT (username)
             DO UPDATE SET
                password_hash = EXCLUDED.password_hash`,
            [
                "test",
                "test@example.invalid",
                hashedPassword
            ]
        );

        console.log("Test account created!");
        console.log("Username: test");
        console.log("Password: test");

    } finally {

        await db.end();
    }
}


/* RUN FUNCTION */

createTestAccount().catch(function(error) {

    console.error(error);

    process.exit(1);
});
