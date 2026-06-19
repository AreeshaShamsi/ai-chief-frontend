import {
  LayoutDashboard,
  PhoneCall,
  Settings,
  Users,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Leads", icon: Users },
  { label: "Calls", icon: PhoneCall },
  { label: "Settings", icon: Settings },
];

function Sidebar({ isOpen = false, onClose }) {
  return (
    <>
      {isOpen ? (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-20 bg-black/35 lg:hidden"
          onClick={onClose}
          type="button"
        />
      ) : null}

      <aside
        className={`fixed left-0 top-0 z-30 flex h-screen w-[72px] flex-col items-center border-r border-[#E5E7EB] bg-white transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="mt-5 flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#155DFC] text-base font-bold text-white">
          AI
        </div>

        <nav className="mt-8 flex flex-col items-center gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                aria-label={item.label}
                className={`group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  item.active
                    ? "bg-[#EFF6FF] text-[#155DFC]"
                    : "text-[#64748B] hover:bg-[#F8FAFC]"
                }`}
                href="#"
                key={item.label}
                title={item.label}
              >
                <Icon size={22} strokeWidth={2.2} />
                <span className="pointer-events-none absolute left-[54px] top-1/2 z-40 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0F172A] px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
