import Icons from "../../icons/Icons";
import Button from "./Button";

export default function NotAvailable({ pageName, onGoHome }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 flex-1 px-6 text-center">
      <span>{Icons.notAvailable}</span>
      <h2 className="text-xl font-semibold text-secondary">Page Not Available</h2>
      <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
        <span className="font-medium text-gray-700">{pageName}</span> isn't available
        in this workspace yet.
      </p>
      <Button onClick={onGoHome}>
        {Icons.knowledge}
        Go to Knowledge Base
      </Button>
    </div>
  );
}
