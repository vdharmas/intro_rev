import "dotenv/config";
import {
  CreateBucketCommand,
  HeadBucketCommand,
  PutBucketCorsCommand,
  PutBucketPolicyCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getEnvironment } from "../config/environment.js";

async function main() {
  const environment = getEnvironment();
  const client = new S3Client({
    endpoint: environment.S3_ENDPOINT,
    region: environment.S3_REGION,
    forcePathStyle: true,
    credentials: {
      accessKeyId: environment.S3_ACCESS_KEY_ID,
      secretAccessKey: environment.S3_SECRET_ACCESS_KEY,
    },
  });

  try {
    await client.send(
      new HeadBucketCommand({ Bucket: environment.S3_BUCKET }),
    );
    console.log(`Storage bucket already exists: ${environment.S3_BUCKET}`);
  } catch {
    await client.send(
      new CreateBucketCommand({ Bucket: environment.S3_BUCKET }),
    );
    console.log(`Created storage bucket: ${environment.S3_BUCKET}`);
  }

  await client.send(
    new PutBucketPolicyCommand({
      Bucket: environment.S3_BUCKET,
      Policy: JSON.stringify({
        Version: "2012-10-17",
        Statement: [
          {
            Sid: "PublicPortfolioMediaRead",
            Effect: "Allow",
            Principal: "*",
            Action: ["s3:GetObject"],
            Resource: [`arn:aws:s3:::${environment.S3_BUCKET}/*`],
          },
        ],
      }),
    }),
  );

  await client.send(
    new PutBucketCorsCommand({
      Bucket: environment.S3_BUCKET,
      CORSConfiguration: {
        CORSRules: [
          {
            AllowedOrigins: [environment.CMS_ORIGIN, environment.APP_ORIGIN],
            AllowedMethods: ["GET", "PUT", "HEAD"],
            AllowedHeaders: ["*"],
            ExposeHeaders: ["ETag"],
            MaxAgeSeconds: 3600,
          },
        ],
      },
    }),
  );

  console.log("Storage policy and CORS are ready.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
