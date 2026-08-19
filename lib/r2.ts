import { S3Client } from "@aws-sdk/client-s3";

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucketName = process.env.R2_BUCKET_NAME;
const endpoint = process.env.R2_ENDPOINT;

if (!accountId) {
  throw new Error("R2_ACCOUNT_ID is not defined.");
}

if (!accessKeyId) {
  throw new Error("R2_ACCESS_KEY_ID is not defined.");
}

if (!secretAccessKey) {
  throw new Error("R2_SECRET_ACCESS_KEY is not defined.");
}

if (!bucketName) {
  throw new Error("R2_BUCKET_NAME is not defined.");
}

if (!endpoint) {
  throw new Error("R2_ENDPOINT is not defined.");
}

export const r2 = new S3Client({
  region: "auto",
  endpoint,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

export const R2_BUCKET_NAME = bucketName;