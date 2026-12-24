import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/paths.js";

const ROOT = path.resolve(UPLOAD_ROOT);

export function uploadPath(relativePath) {
    const fullPath = path.resolve(ROOT, relativePath);
    if (!fullPath.startsWith(ROOT + path.sep)) {
        throw new Error("Invalid upload path");
    }
    return fullPath;
}

export async function removeUpload(relativePath) {
    if (!relativePath) return;
    try {
        await fs.unlink(uploadPath(relativePath));
    } catch (err) {
        if (err.code !== "ENOENT") console.error("removeUpload failed:", err);
    }
}