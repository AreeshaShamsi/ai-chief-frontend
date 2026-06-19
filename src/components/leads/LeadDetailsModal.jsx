import { X } from "lucide-react";

import StatusBadge from "../ui/StatusBadge";

const fields = [
  { label: "Prospect Name", key: "prospectName" },
  { label: "Phone", key: "phone" },
  { label: "Script Type", key: "scriptType" },
  { label: "Connection", key: "connection", type: "status" },
  { label: "Interested", key: "interested" },
  { label: "Interest Level", key: "interestLevel" },
  { label: "Lead Type", key: "leadType" },
  { label: "Next Action", key: "nextAction" },
  { label: "Created At", key: "createdAt" },
  { label: "AI Summary", key: "aiSummary", wide: true },
  { label: "Transcript", key: "transcript", wide: true },
];

function LeadDetailsModal({ lead, onClose }) {
  if (!lead) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.22)]">
        <button
          aria-label="Close lead details"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-[#60718A] hover:bg-[#F8FAFC] hover:text-[#0B1B35]"
          onClick={onClose}
          type="button"
        >
          <X size={20} strokeWidth={2.2} />
        </button>

        <h2 className="pr-10 text-xl font-bold text-[#0B1B35]">
          Lead Details
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <div
              className={`rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 ${
                field.wide ? "md:col-span-2" : ""
              }`}
              key={field.key}
            >
              <p className="text-xs font-bold uppercase tracking-[0.04em] text-[#60718A]">
                {field.label}
              </p>
              <div className="mt-2 text-sm leading-6 text-[#0B1B35]">
                {field.type === "status" ? (
                  <StatusBadge status={lead[field.key]} />
                ) : (
                  lead[field.key]
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeadDetailsModal;
