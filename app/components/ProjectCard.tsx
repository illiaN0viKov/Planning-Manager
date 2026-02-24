type Project = {
  id: number;
  name: string;
  description?: string;
  start_date?: string;
  is_completed: boolean;
};

type Props = {
  project: Project;
  onClick: () => void;
};

export default function ProjectCard({ project, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl border p-4 shadow-sm hover:shadow-md transition bg-white"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{project.name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            project.is_completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {project.is_completed ? "Completed" : "In progress"}
        </span>
      </div>

      {project.start_date && (
        <p className="text-sm text-gray-500 mt-2">
          Start: {project.start_date}
        </p>
      )}
    </div>
  );
}