import { useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";

function MainLayout({ children, onImportClick }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] text-[#0B1B35]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="min-h-screen lg:ml-[72px]">
        <div className="h-[3px] w-full bg-black" />
        <Header
          onImportClick={onImportClick}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        {children}
      </div>
    </div>
  );
}

export default MainLayout;
