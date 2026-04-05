import { useState } from "react";
import Icons from "../../icons/Icons";
import Button from "./Button";

export default function Modal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    name:        "",
    description: "",
    vectorStore: "Qdrant",
    embedding:   "text-embedding-ada-002",
  });
  const [nameError, setNameError] = useState(false);

  const set = (key) => (e) => {
    if (key === "name") setNameError(false);
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleCreate = () => {
    if (!form.name.trim()) {
      setNameError(true);
      return;
    }
    const today = new Date();
    const date = [
      String(today.getDate()).padStart(2, "0"),
      String(today.getMonth() + 1).padStart(2, "0"),
      today.getFullYear(),
    ].join("/");

    onCreate({ title: form.name.trim(), description: form.description, date });
  };

  return (
    <div
      className="fixed inset-0 bg-black/25 z-[200] flex justify-end"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-[420px] max-w-full bg-white h-full shadow-[-4px_0_24px_rgba(0,0,0,0.12)] flex flex-col">
        <div className="flex items-start justify-between px-5 py-5 border-b border-gray-200 flex-shrink-0">
          <div>
            <h2 className="text-[15px] font-semibold text-secondary">
              Create New Knowledge Base
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 -mt-0.5 ml-3 flex-shrink-0"
            aria-label="Close"
          >
            {Icons.close}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
          {/* Name */}
          <FormField label="Name (Cannot be edited later) *">
            <input
              className={`form-input w-full px-2.5 py-2 border rounded-md text-[13px] text-gray-700 outline-none transition-colors placeholder:text-gray-400
                ${nameError
                  ? "border-red-400 focus:border-red-400"
                  : "border-gray-200 focus:border-primary"
                }`}
              placeholder="Name"
              value={form.name}
              onChange={set("name")}
            />
            {nameError && (
              <p className="text-[11px] text-red-500 mt-1">Name is required.</p>
            )}
          </FormField>

          {/* Description */}
          <FormField label="Description">
            <textarea
              className="w-full px-2.5 py-2 border border-gray-200 rounded-md text-[13px] text-gray-700 outline-none transition-colors placeholder:text-gray-400 focus:border-primary resize-y min-h-[80px]"
              placeholder="Description"
              value={form.description}
              onChange={set("description")}
            />
          </FormField>

          {/* Vector Store */}
          <FormField label="Vector Store *">
            <SelectField value={form.vectorStore} onChange={set("vectorStore")}>
              <option>Qdrant</option>
              <option>Pinecone</option>
              <option>Weaviate</option>
            </SelectField>
          </FormField>

          {/* LLM Embedding Model */}
          <FormField label="LLM Embedding Model *">
            <SelectField value={form.embedding} onChange={set("embedding")}>
              <option>text-embedding-ada-002</option>
              <option>text-embedding-3-small</option>
              <option>text-embedding-3-large</option>
            </SelectField>
          </FormField>
        </div>

        {/* ── Footer ── */}
        <div className="px-5 py-4 border-t border-gray-200 flex justify-end flex-shrink-0">
          <Button onClick={handleCreate}>Create</Button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] font-medium text-gray-600">{label}</label>
      {children}
    </div>
  );
}

function SelectField({ value, onChange, children }) {
  return (
    <div className="relative">
      <select
        className="w-full appearance-none px-2.5 py-2 border border-gray-200 rounded-md text-[13px] text-gray-700 outline-none bg-white cursor-pointer focus:border-primary transition-colors pr-8"
        value={value}
        onChange={onChange}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 flex">
        {Icons.chevronDown}
      </span>
    </div>
  );
}
