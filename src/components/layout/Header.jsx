import { Menu, Plus } from "lucide-react";

import Button from "../ui/Button";

function Header({ onImportClick, onMenuClick }) {
  return (
    <header className="border-b border-[#E5E7EB] bg-white">
      <div className="flex min-h-20 w-full flex-col gap-4 px-5 py-4 sm:px-7 md:flex-row md:items-center md:justify-between md:gap-6 md:py-[15px]">
        <div className="flex min-w-0 items-center gap-4">
          <button
            aria-label="Open sidebar"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#64748B] hover:bg-[#F8FAFC] lg:hidden"
            onClick={onMenuClick}
            type="button"
          >
            <Menu size={22} strokeWidth={2.2} />
          </button>
          <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl bg-[#155DFC] text-lg font-bold text-white">
            AI
          </div>
          <h1 className="truncate text-[24px] font-bold tracking-[0.01em] text-[#0B1B35]">
            AI CHIEF
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <div className="inline-flex h-10 w-fit items-center rounded-full bg-[#DCFCE7] px-4 text-sm font-semibold text-[#008236]">
            AI Agent Live
          </div>
          <Button
            icon={Plus}
            className="w-full sm:w-auto"
            onClick={onImportClick}
          >
            Import Meta Leads
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
