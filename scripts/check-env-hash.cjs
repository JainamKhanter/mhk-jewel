
// const bcrypt = require("bcryptjs");
// const dotenv = require("dotenv");

// const path = require("node:path");

// const envPath = path.resolve(process.cwd(), ".env.local");
// const result = dotenv.config({ path: envPath });

// async function checkPasswordHash() {


// if (result.error) {
//   console.error("Failed to load .env.local:", result.error.message);
//   process.exit(1);
// }

// const hash = process.env.ADMIN_PASSWORD_HASH;

// console.log("\n--- ADMIN_PASSWORD_HASH Diagnostic ---");
// console.log("Environment file:", envPath);
// console.log("Variable exists:", hash !== undefined);
// console.log("Length:", hash?.length ?? 0);
// console.log("First 12 characters:", JSON.stringify(hash?.slice(0, 12)));
// console.log("Complete hash:", JSON.stringify(hash));
// console.log("Has surrounding whitespace:", hash !== undefined && hash !== hash.trim());

// const passwordMatches = await bcrypt.compare(
//           "insert_test_password_here",
//           hash
//         );

// console.log("Password matches test password:", passwordMatches);
// console.log("---------------------------------------\n");

//     }
// checkPasswordHash();
