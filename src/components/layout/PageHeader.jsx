import Icons from "../../icons/Icons";
import Button from "../ui/Button";
import SearchInput from "../ui/SearchInput";

export default function PageHeader({ onCreateNew, search, onSearch }) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-2.5 px-6 pt-4 pb-3 flex-shrink-0">
      <h1 className="text-[18px] font-semibold text-gray-900">Knowledge Base</h1>

      <div className="flex items-center gap-2.5">
        <SearchInput
          value={search}
          onChange={onSearch}
          className="w-[220px]"
        />
        <Button onClick={onCreateNew}>
          {Icons.plus}
          Create New
        </Button>
      </div>
    </div>
  );
}
