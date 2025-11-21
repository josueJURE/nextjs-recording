import { NextRequest, NextResponse } from "next/server";
import chatCompletion from "@/lib/chatCompletion";




export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userInput = body.input;
    let aiResponse = await chatCompletion(userInput);





    // db.query("SELECT * FROM capitals", (err, res) => {
    //   if (err) {
    //     console.error("Error executing query", err.stack);
    //   } else {
    //     quiz = res.rows;
    //   }
    //   db.end();
    // });

    return NextResponse.json({
      status: "ok",
      received: body,
      response: aiResponse,
    });
  } catch (error) {
    console.log(error);
  }
}
