"use client";

import { useState } from "react";
import PlacesList from "./PlacesList";

type Place = {
  id: number;
  title: string;
  notes?: string;
  is_visited: boolean;
};

type Project = {
  id: number;
  name: string;
  description?: string;
  start_date?: string;
  is_completed: boolean;
  places: Place[];
};

type Props = {
  project: Project;
  onClose: () => void;
  onDelete: (id: number) => void;
  onUpdateProject: (
    projectId: number,
    data: Partial<Project>
  ) => void;
  onUpdatePlace: (
    placeId: number,
    data: Partial<Place>
  ) => void;
};

export default function ProjectModal({
  project,
  onClose,
  onDelete,
  onUpdateProject,
  onUpdatePlace,
}: Props) {
  const [editMode, setEditMode] = useState(false);

  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description || "");
  const [startDate, setStartDate] = useState(project.start_date || "");
  const [isCompleted, setIsCompleted] = useState(project.is_completed);

  function handleSave() {
    onUpdateProject(project.id, {
      name,
      description,
      start_date: startDate || undefined,
      is_completed: isCompleted,
    });
    setEditMode(false);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-4">
          {editMode ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="text-2xl font-bold w-full border-b focus:outline-none"
            />
          ) : (
            <h2 className="text-2xl font-bold">{project.name}</h2>
          )}

          <p className="text-sm text-gray-600 mt-1">
            {(editMode ? isCompleted : project.is_completed)
              ? "Completed"
              : "In progress"}
          </p>

          {/* Completion toggle (edit mode only) */}
          {editMode && (
            <div className="mt-3 flex items-center gap-2">
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={(e) => setIsCompleted(e.target.checked)}
                className="w-4 h-4"
              />
              <label className="text-sm font-medium">
                Mark as completed
              </label>
            </div>
          )}
        </div>

        {/* Meta */}
        {editMode ? (
          <>
            <div className="mb-3">
              <label className="text-sm font-medium">Start date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 w-full border px-3 py-2 rounded"
              />
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full border px-3 py-2 rounded"
              />
            </div>
          </>
        ) : (
          <>
            {project.start_date && (
              <p className="text-sm mb-2">
                <strong>Start date:</strong> {project.start_date}
              </p>
            )}

            {project.description && (
              <p className="text-gray-700 mb-4">
                {project.description}
              </p>
            )}
          </>
        )}

        {/* Places */}
        <h3 className="font-semibold mb-2">Places</h3>

        {project.places.length === 0 ? (
          <p className="text-sm text-gray-500">No places added.</p>
        ) : (
          <PlacesList
            places={project.places}
            onUpdatePlace={onUpdatePlace}
          />
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-between">
          <button
            onClick={() => onDelete(project.id)}
            className="px-4 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700"
          >
            Delete Project
          </button>

          <div className="flex gap-2">
            {editMode ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 text-sm rounded bg-black text-white"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 text-sm rounded border"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="px-4 py-2 text-sm rounded border"
              >
                Edit Project
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}