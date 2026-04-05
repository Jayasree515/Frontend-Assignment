import Icons from "../../icons/Icons";
import Button from "./Button";

export default function EmptyState({ search, onCreateNew }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
      <span className="opacity-60">{Icons.emptyFile}</span>
      <p className="text-sm text-gray-400 font-medium">No Knowledge Bases Found</p>
      {search === "" && (
        <Button onClick={onCreateNew}>
          {Icons.plus}
          Create New
        </Button>
      )}
    </div>
  );
}
