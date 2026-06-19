import { PhoneCall, PhoneOff, Users } from "lucide-react";
import { useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import LeadDetailsModal from "../../components/leads/LeadDetailsModal";
import ImportMetaLeadsModal from "../../components/leads/ImportMetaLeadsModal";
import LeadsTable from "../../components/leads/LeadsTable";
import SearchInput from "../../components/ui/SearchInput";
import StatCard from "../../components/ui/StatCard";

const initialLeads = [
  {
    prospectName: "John Doe",
    phone: "+1234567890",
    scriptType: "real_estate_internal_call",
    connection: "NOT CALLED",
    aiSummary: "-",
    interested: "-",
    interestLevel: "-",
    leadType: "-",
    nextAction: "-",
    transcript: "-",
    createdAt: "2026-06-19",
  },
  {
    prospectName: "Jane Smith",
    phone: "+1987654321",
    scriptType: "real_estate_internal_call",
    connection: "CONNECTED",
    aiSummary: "Prospect is interested in AI calling solutions for real estate.",
    interested: "Yes",
    interestLevel: "High",
    leadType: "Hot Lead",
    nextAction: "Follow up tomorrow",
    transcript: "Customer asked for pricing and demo.",
    createdAt: "2026-06-19",
  },
];

const importedMetaLeads = [
  {
    prospectName: "Amit Sharma",
    phone: "+919876543210",
    scriptType: "meta_real_estate_call",
    connection: "NOT CALLED",
    aiSummary: "-",
    interested: "-",
    interestLevel: "-",
    leadType: "Meta Lead",
    nextAction: "Call today",
    transcript: "-",
    createdAt: "2026-06-19",
  },
  {
    prospectName: "Priya Verma",
    phone: "+919123456789",
    scriptType: "meta_real_estate_call",
    connection: "NOT CALLED",
    aiSummary: "-",
    interested: "-",
    interestLevel: "-",
    leadType: "Meta Lead",
    nextAction: "Call today",
    transcript: "-",
    createdAt: "2026-06-19",
  },
];

function Dashboard() {
  const [leads, setLeads] = useState(initialLeads);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const connectedCount = leads.filter(
    (lead) => lead.connection === "CONNECTED",
  ).length;
  const notConnectedCount = leads.filter(
    (lead) => lead.connection !== "CONNECTED",
  ).length;

  const stats = [
    {
      label: "Total Leads",
      value: leads.length,
      icon: Users,
    },
    {
      label: "Calls Connected",
      value: connectedCount,
      icon: PhoneCall,
    },
    {
      label: "Not Connected",
      value: notConnectedCount,
      icon: PhoneOff,
    },
  ];

  const handleImportLeads = () => {
    setLeads((currentLeads) => [...currentLeads, ...importedMetaLeads]);
    setIsImportModalOpen(false);
    setSuccessMessage("Meta leads imported successfully");
  };

  const handleRowClick = (lead) => {
    setSelectedLead(lead);
    setIsLeadModalOpen(true);
  };

  const handleCloseLeadModal = () => {
    setIsLeadModalOpen(false);
    setSelectedLead(null);
  };

  return (
    <MainLayout onImportClick={() => setIsImportModalOpen(true)}>
      <main className="w-full p-5 sm:p-7">
        {successMessage ? (
          <div className="mb-5 rounded-xl border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-sm font-semibold text-[#008236]">
            {successMessage}
          </div>
        ) : null}

        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
            />
          ))}
        </section>

        <section className="mt-7 overflow-hidden rounded-2xl border border-[#D7DCE3] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
          <div className="flex min-h-[104px] flex-col gap-4 border-b border-[#E5E7EB] px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-lg font-bold text-black">Leads Management</h2>

            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <SearchInput />
            </div>
          </div>

          <LeadsTable leads={leads} onRowClick={handleRowClick} />
        </section>
      </main>

      {isLeadModalOpen ? (
        <LeadDetailsModal lead={selectedLead} onClose={handleCloseLeadModal} />
      ) : null}

      <ImportMetaLeadsModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleImportLeads}
      />
    </MainLayout>
  );
}

export default Dashboard;
