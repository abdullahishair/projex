import { randomUUID } from "node:crypto";
import { env } from "../../configs/env.js";
import { supabase } from "../../lib/supabase.js";
type UploadFileOptions = {
  bucketName?: string;
  file: Buffer;
  mimeType: string;
};

export async function upload({
  bucketName = env.SUPABASE_BUCKET_NAME,
  file,
  mimeType,
}: UploadFileOptions): Promise<string> {
  try {
    const extension = mimeType.split("/")[1] ?? "bin";
    const fileName = `${randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file, {
        contentType: mimeType,
        upsert: false,
      });

    if (error) {
      throw error;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(fileName);

    return publicUrl;
  } catch (error) {
    console.error("Failed to upload file to Supabase:", error);

    throw new Error("Failed to upload file.");
  }
}
