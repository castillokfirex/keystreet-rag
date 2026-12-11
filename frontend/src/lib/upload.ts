import { API_BASE, ProblemError, TENANT_SLUG } from "./api";
import type { DocumentUploadResponse, ProblemDetailPayload } from "./types";
import { useAuthStore } from "@/stores/auth";

export function uploadDocumentWithProgress(
  file: File,
  title: string,
  onProgress?: (percent: number) => void,
): Promise<DocumentUploadResponse> {
  // Demo pública: sin backend, la subida se simula con fetch (interceptado)
  if (import.meta.env.VITE_DEMO === "true") return uploadInDemo(file, title, onProgress);
  return new Promise((resolve, reject) => {
    const token = useAuthStore.getState().accessToken;
    const xhr = new XMLHttpRequest();
    const qs = title.trim()
      ? `?title=${encodeURIComponent(title.trim())}`
      : "";
    xhr.open("POST", `${API_BASE}/v1/admin/documents${qs}`);
    xhr.withCredentials = true;
    xhr.setRequestHeader("X-Tenant-Slug", TENANT_SLUG);
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable && onProgress) {
        onProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    };

    xhr.onload = () => {
      let parsed: ProblemDetailPayload | DocumentUploadResponse;
      try {
        parsed = JSON.parse(xhr.responseText || "{}");
      } catch {
        parsed = { detail: xhr.statusText };
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(parsed as DocumentUploadResponse);
      } else {
        reject(new ProblemError(xhr.status, parsed as ProblemDetailPayload));
      }
    };

    xhr.onerror = () => {
      reject(
        new ProblemError(0, {
          detail: "Error de red al subir el PDF.",
        }),
      );
    };

    const form = new FormData();
    form.append("file", file);
    xhr.send(form);
  });
}

async function uploadInDemo(
  file: File,
  title: string,
  onProgress?: (percent: number) => void,
): Promise<DocumentUploadResponse> {
  const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  if (String.fromCharCode(...head) !== "%PDF-") {
    throw new ProblemError(415, { status: 415, detail: "El archivo no es un PDF válido." });
  }
  for (const pct of [20, 55, 85, 100]) {
    onProgress?.(pct);
    await new Promise((r) => setTimeout(r, 180));
  }
  const qs = title.trim() ? `?title=${encodeURIComponent(title.trim())}` : "";
  const res = await fetch(`${API_BASE}/v1/admin/documents${qs}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${useAuthStore.getState().accessToken ?? ""}` },
  });
  return (await res.json()) as DocumentUploadResponse;
}
