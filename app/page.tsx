"use client";

import { useEffect, useState } from "react";
import {
  fetchProjects,
  fetchProject,
  deleteProject,
  updatePlace,
} from "./lib/api";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import CreateProjectForm from "./components/CreateProjectForm";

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

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);



  const openProject = async (id: number) => {
    const project = await fetchProject(id);
    setSelectedProject(project);
  };

  const handleDeleteProject = async (id: number) => {
    await deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setSelectedProject(null);
  };

  const handleUpdateProject = async (
    projectId: number,
    data: Partial<Project>
  ) => {
    const res = await fetch(
      `http://127.0.0.1:8000/api/projects/${projectId}/`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );

    const updatedProject = await res.json();

    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? updatedProject : p
      )
    );

    setSelectedProject(updatedProject);
  };



  const handleUpdatePlace = async (
    placeId: number,
    data: Partial<Place>
  ) => {
    if (!selectedProject) return;

    const updatedPlace = await updatePlace(
      selectedProject.id,
      placeId,
      data
    );

    setSelectedProject({
      ...selectedProject,
      places: selectedProject.places.map((p) =>
        p.id === placeId ? updatedPlace : p
      ),
    });
  };



  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b">
        <h1 className="text-xl font-semibold">
          Travel Projects
        </h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-10 h-10 rounded-full bg-black text-white"
        >
          +
        </button>
      </div>

      {showForm && (
        <div className="bg-white border-b">
          <div className="p-6 flex justify-center">
            <div className="w-full max-w-lg">
              <CreateProjectForm
                onCreated={(project) => {
                  setProjects((prev) => [...prev, project]);
                  setSelectedProject(project);
                  setShowForm(false);
                }}
                onClose={() => setShowForm(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => openProject(project.id)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDelete={handleDeleteProject}
          onUpdateProject={handleUpdateProject}
          onUpdatePlace={handleUpdatePlace}
        />
      )}
    </main>
  );
}