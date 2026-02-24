"use client";

import { useEffect, useState } from "react";

type PlaceOption = {
  external_id: number;
  title: string;
};

type Project = {
  id: number;
  name: string;
  description?: string;
  start_date?: string;
  is_completed: boolean;
  places: any[];
};

type Props = {
  onCreated: (project: Project) => void;
  onClose: () => void;
};

export default function CreateProjectForm({
  onCreated,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");

  const [search, setSearch] = useState("");
  const [options, setOptions] = useState<PlaceOption[]>([]);
  const [selected, setSelected] = useState<PlaceOption[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!search.trim()) {
      setOptions([]);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => {
      fetch(
        `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
          search
        )}&fields=id,title&limit=10`,
        { signal: controller.signal }
      )
        .then((res) => res.json())
        .then((data) => {
          if (!data?.data) return;

          setOptions(
            data.data.map((item: any) => ({
              external_id: item.id,
              title: item.title,
            }))
          );
        })
        .catch(() => {});
    }, 300); // debounce

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      name,
      description: description || null,
      start_date: startDate || null,
      places_input: selected.map((p) => ({
        external_id: p.external_id,
      })),
    };

    try {
      const res = await fetch(
        `http://localhost:8000/api/projects/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.detail || "Failed to create project");
      }

      const project = await res.json();
      onCreated(project);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl bg-white p-6 rounded-lg shadow mx-auto"
    >
      <h2 className="text-lg font-semibold mb-4">
        Create Project
      </h2>

      {error && (
        <p className="mb-3 text-sm text-red-600">{error}</p>
      )}

      {/* Name */}
      <div className="mb-3">
        <label className="text-sm font-medium">Name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Description */}
      <div className="mb-3">
        <label className="text-sm font-medium">
          Description
        </label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Start date */}
      <div className="mb-3">
        <label className="text-sm font-medium">
          Start Date
        </label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="mt-1 w-full border px-3 py-2 rounded"
        />
      </div>

      {/* Place search */}
      <div className="mb-4 relative">
        <label className="text-sm font-medium">
          Add places
        </label>

        <input
          placeholder="Search artwork title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mt-1 w-full border px-3 py-2 rounded"
        />

        {options.length > 0 && (
          <div className="absolute z-10 bg-white border rounded w-full mt-1 max-h-48 overflow-y-auto">
            {options.map((opt) => (
              <button
                type="button"
                key={opt.external_id}
                onClick={() => {
                  setSelected((prev) =>
                    prev.some(
                      (p) =>
                        p.external_id === opt.external_id
                    )
                      ? prev
                      : [...prev, opt]
                  );
                  setSearch("");
                  setOptions([]);
                }}
                className="block w-full text-left px-3 py-2 hover:bg-gray-100"
              >
                {opt.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected places */}
      {selected.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {selected.map((p) => (
            <span
              key={p.external_id}
              className="px-2 py-1 text-sm bg-gray-200 rounded"
            >
              {p.title}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-black text-white rounded"
        >
          {loading ? "Creating..." : "Create"}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}