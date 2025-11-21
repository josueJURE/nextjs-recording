import { NextRequest, NextResponse } from "next/server";

import db from "@/lib/db";
import { supabase } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";
const id = uuidv4();

console.log(db);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const joke = body.joke;
    console.log("joke", joke);

    const { data, error } = await supabase.from("jokes").insert([{ id, joke }]);

    console.log("data", data)

    if (error) {
      console.error(error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      status: "ok",
      received: body,
      response: "joke received",
    });
  } catch (err) {
    console.log(err);
  }
}

// Assuming 'db' is your pg.Client instance and it has been connected.
// Make sure this code is inside an 'async' function (e.g., in a route handler).

// async function insertJoke(db: pg.Client, aiResponse: string) {
//   // ⚠️ CRITICAL: Use query parameters to prevent SQL Injection
//   // The placeholder $1 is replaced by the value in the array [aiResponse]
//   const sqlQuery = `INSERT INTO jokes (joke) VALUES ($1)`;

//   try {
//     // Use await to wait for the Promise to resolve
//     const res = await db.query(sqlQuery, [aiResponse]);

//     // Success: Log the result
//     console.log("Insert successful. Rows affected:", res.rowCount);

//     // This should be done outside, but if you need it here:
//     // await db.end();
//   } catch (err: any) {
//     // Error: Handle the exception
//     console.error("Error executing query", err.stack);
//   } finally {
//     // Clean up the connection if you are using a single-use client
//     // await db.end();
//   }
// }
