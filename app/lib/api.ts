const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Projects

export async function fetchProjects() {
  const res = await fetch(`${API_BASE_URL}/projects/`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function fetchProject(id: number) {
  const res = await fetch(`${API_BASE_URL}/projects/${id}/`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch project");
  return res.json();
}

export async function deleteProject(id: number) {
  const res = await fetch(`${API_BASE_URL}/projects/${id}/`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete project");
}

// Places

export async function updatePlace(
  projectId: number,
  placeId: number,
  data: { notes?: string; is_visited?: boolean }
) {
  const res = await fetch(
    `${API_BASE_URL}/projects/${projectId}/places/${placeId}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to update place");
  return res.json();
}