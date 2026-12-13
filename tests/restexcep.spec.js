import {test, expect} from '@playwright/test'
import fs from "fs"

test("logging, error handling, assertion", async ({ request }) => {

    try {

        const res = await request.get(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!res.ok()) {
            throw new Error("error");
        }

        const respjson = await res.json();

        console.log(respjson)
        //API assertions
        // Status code
        expect(res.status()).toBe(200);

        // Verify property exists
        expect(respjson).toHaveProperty('id');

        // Exact match
        expect(respjson.id).toBe(1);

        // Partial text match
        expect(respjson.title).toContain('sunt');

        // Not null / not empty
        expect(respjson.body).toBeTruthy();

        // Verify type
        expect(typeof respjson.userId).toBe('number');
        //logging API output to a file 
        fs.writeFileSync(
            'apiResponse.json',
            JSON.stringify(respjson, null, 2)

        );

        console.log("Response saved successfully");

    } 
    catch (error) {

        console.error("Error:", error.message);

        throw error; // Fail the test
    }
});