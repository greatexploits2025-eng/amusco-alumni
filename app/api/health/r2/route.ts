import { HeadBucketCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

import {
  r2,
  R2_BUCKET_NAME,
} from "@/lib/r2";

export async function GET() {
  try {
    await r2.send(
      new HeadBucketCommand({
        Bucket: R2_BUCKET_NAME,
      }),
    );

    return NextResponse.json({
      ok: true,
      storage: "connected",
      bucket: R2_BUCKET_NAME,
    });
  } catch (error) {
    console.error(
      "R2 health check failed:",
      error,
    );

    return NextResponse.json(
      {
        ok: false,
        storage: "connection failed",
        bucket: R2_BUCKET_NAME,
      },
      {
        status: 500,
      },
    );
  }
}