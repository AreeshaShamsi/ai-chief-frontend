import LeadRow from "./LeadRow";

const columns = [
  "Prospect Name",
  "Phone",
  "Script Type",
  "Connection",
  "AI Summary",
  "Interested",
  "Interest Level",
  "Lead Type",
  "Next Action",
  "Transcript",
  "Created At",
];

function LeadsTable({ leads, onRowClick }) {
  return (
    <div className="relative">
      <div className="hide-scrollbar overflow-x-auto">
        <table className="w-full min-w-[1500px] border-collapse">
          <thead>
            <tr className="h-[70px] bg-[#F8FAFC] text-left text-xs font-bold uppercase tracking-[0.04em] text-[#60718A]">
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-6 py-4">
                  {column}
                </th>
              ))}
              <th className="sticky right-0 z-20 w-[170px] min-w-[170px] whitespace-nowrap border-l border-[#E5E7EB] bg-[#F8FAFC] px-6 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow
                key={`${lead.prospectName}-${lead.phone}`}
                lead={lead}
                onRowClick={onRowClick}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeadsTable;
