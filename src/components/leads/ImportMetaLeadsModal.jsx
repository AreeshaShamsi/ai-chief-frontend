import { X } from "lucide-react";
import { useState } from "react";

import Button from "../ui/Button";

const initialForm = {
  leadSourceName: "",
  campaignName: "",
  csvFile: null,
  pastedLeads: "",
};

function ImportMetaLeadsModal({ isOpen, onClose, onImport }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  if (!isOpen) {
    return null;
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.leadSourceName.trim()) {
      nextErrors.leadSourceName = "Lead Source Name is required.";
    }

    if (!form.campaignName.trim()) {
      nextErrors.campaignName = "Campaign Name is required.";
    }

    if (!form.csvFile && !form.pastedLeads.trim()) {
      nextErrors.importData = "Upload a CSV file or paste leads data.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    onImport();
    setForm(initialForm);
    setErrors({});
  };

  const handleClose = () => {
    setForm(initialForm);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6">
      <form
        className="relative w-full max-w-[520px] rounded-2xl bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.22)]"
        onSubmit={handleSubmit}
      >
        <button
          aria-label="Close import modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-[#60718A] hover:bg-[#F8FAFC] hover:text-[#0B1B35]"
          onClick={handleClose}
          type="button"
        >
          <X size={20} strokeWidth={2.2} />
        </button>

        <div className="pr-10">
          <h2 className="text-xl font-bold text-[#0B1B35]">
            Import Meta Leads
          </h2>
          <p className="mt-1 text-sm text-[#60718A]">
            Upload or paste your Meta leads data
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-[#0B1B35]">
              Lead Source Name
            </span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-[#D7DCE3] bg-white px-4 text-sm text-[#0B1B35] outline-none focus:border-[#155DFC]"
              onChange={(event) =>
                updateField("leadSourceName", event.target.value)
              }
              value={form.leadSourceName}
            />
            {errors.leadSourceName ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.leadSourceName}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#0B1B35]">
              Campaign Name
            </span>
            <input
              className="mt-2 h-11 w-full rounded-xl border border-[#D7DCE3] bg-white px-4 text-sm text-[#0B1B35] outline-none focus:border-[#155DFC]"
              onChange={(event) =>
                updateField("campaignName", event.target.value)
              }
              value={form.campaignName}
            />
            {errors.campaignName ? (
              <p className="mt-1 text-sm text-red-600">
                {errors.campaignName}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#0B1B35]">
              Upload CSV File
            </span>
            <input
              accept=".csv"
              className="mt-2 block w-full rounded-xl border border-[#D7DCE3] bg-white px-4 py-3 text-sm text-[#0B1B35] file:mr-4 file:rounded-lg file:border-0 file:bg-[#EFF6FF] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#155DFC]"
              onChange={(event) =>
                updateField("csvFile", event.target.files?.[0] ?? null)
              }
              type="file"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#0B1B35]">
              Or paste leads textarea
            </span>
            <textarea
              className="mt-2 min-h-28 w-full resize-y rounded-xl border border-[#D7DCE3] bg-white px-4 py-3 text-sm text-[#0B1B35] outline-none focus:border-[#155DFC]"
              onChange={(event) =>
                updateField("pastedLeads", event.target.value)
              }
              value={form.pastedLeads}
            />
            {errors.importData ? (
              <p className="mt-1 text-sm text-red-600">{errors.importData}</p>
            ) : null}
          </label>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            className="w-full sm:w-auto"
            onClick={handleClose}
            type="button"
            variant="secondary"
          >
            Cancel
          </Button>
          <Button className="w-full sm:w-auto" type="submit">
            Import Leads
          </Button>
        </div>
      </form>
    </div>
  );
}

export default ImportMetaLeadsModal;
