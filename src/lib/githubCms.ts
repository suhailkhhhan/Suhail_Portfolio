import type { PortfolioConfig } from "@/types/portfolio";

export const REPO_OWNER = "suhailkhhhan";
export const REPO_NAME = "Suhail_Portfolio";
export const REPO_BRANCH = "main";
export const CONFIG_REPO_PATH = "public/portfolio-config.json";

export interface GitHubAuthInfo {
  login: string;
  avatarUrl: string;
  canPush: boolean;
}

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

async function ghFetch(path: string, token: string, init?: RequestInit) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token.trim()}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    const msg =
      typeof errBody?.message === "string"
        ? errBody.message
        : `GitHub API error (${res.status})`;
    throw new Error(msg);
  }
  return res.json();
}

export async function verifyAdminToken(token: string): Promise<GitHubAuthInfo> {
  const [user, repo] = await Promise.all([
    ghFetch("/user", token),
    ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME}`, token),
  ]);
  const canPush = Boolean(repo?.permissions?.push || repo?.permissions?.admin);
  if (!canPush) {
    throw new Error(
      `Token for "${user.login}" does not have write access to ${REPO_OWNER}/${REPO_NAME}.`
    );
  }
  return {
    login: String(user.login),
    avatarUrl: String(user.avatar_url || ""),
    canPush,
  };
}

async function getExistingFileSha(
  repoPath: string,
  token: string
): Promise<string | undefined> {
  const res = await fetch(
    `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}?ref=${REPO_BRANCH}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token.trim()}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
    }
  );
  if (res.status === 404) return undefined;
  if (!res.ok) {
    throw new Error(`Unable to inspect ${repoPath} (${res.status}).`);
  }
  const data = await res.json();
  return typeof data?.sha === "string" ? data.sha : undefined;
}

export async function uploadAssetToGitHub(
  file: File,
  folder: "uploads" | "resume",
  token: string
): Promise<string> {
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
  const repoPath =
    folder === "resume"
      ? `public/${safeName}`
      : `public/assets/uploads/${safeName}`;
  const publicUrl =
    folder === "resume" ? safeName : `assets/uploads/${safeName}`;

  const contentBase64 = await fileToBase64(file);
  const sha = await getExistingFileSha(repoPath, token);

  await ghFetch(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`, token, {
    method: "PUT",
    body: JSON.stringify({
      message: `Upload ${safeName} via Portfolio Admin Studio`,
      content: contentBase64,
      branch: REPO_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });

  return publicUrl;
}

export async function publishPortfolioConfig(
  config: PortfolioConfig,
  token: string,
  commitMessage?: string
): Promise<{ commitSha: string; htmlUrl: string }> {
  const nextConfig: PortfolioConfig = {
    ...config,
    updatedAt: new Date().toISOString(),
  };
  const jsonText = JSON.stringify(nextConfig, null, 2) + "\n";
  const sha = await getExistingFileSha(CONFIG_REPO_PATH, token);

  const result = await ghFetch(
    `/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CONFIG_REPO_PATH}`,
    token,
    {
      method: "PUT",
      body: JSON.stringify({
        message:
          commitMessage?.trim() ||
          "Update portfolio configuration via Admin Studio",
        content: encodeBase64Utf8(jsonText),
        branch: REPO_BRANCH,
        ...(sha ? { sha } : {}),
      }),
    }
  );

  return {
    commitSha: String(result?.commit?.sha || "").slice(0, 7),
    htmlUrl: String(
      result?.commit?.html_url ||
        `https://github.com/${REPO_OWNER}/${REPO_NAME}/actions`
    ),
  };
}
