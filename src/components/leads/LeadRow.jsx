import { Phone } from "lucide-react";

import Button from "../ui/Button";
import StatusBadge from "../ui/StatusBadge";

function LeadRow({ lead, onRowClick }) {
  return (
    <tr
      className="h-[66px] cursor-pointer border-b border-[#E5E7EB] bg-white text-base text-[#0B1B35] hover:bg-slate-50 last:border-b-0"
      onClick={() => onRowClick(lead)}
    >
      <td className="whitespace-nowrap px-6 py-4 font-medium">
        {lead.prospectName}
      </td>
      <td className="whitespace-nowrap px-6 py-4">{lead.phone}</td>
      <td className="whitespace-nowrap px-6 py-4">{lead.scriptType}</td>
      <td className="whitespace-nowrap px-6 py-4">
        <StatusBadge status={lead.connection} />
      </td>
      <td className="max-w-[260px] truncate overflow-hidden whitespace-nowrap px-6 py-4">
        {lead.aiSummary}
      </td>
      <td className="whitespace-nowrap px-6 py-4">{lead.interested}</td>
      <td className="whitespace-nowrap px-6 py-4">{lead.interestLevel}</td>
      <td className="whitespace-nowrap px-6 py-4">{lead.leadType}</td>
      <td className="whitespace-nowrap px-6 py-4">{lead.nextAction}</td>
      <td className="max-w-[260px] truncate overflow-hidden whitespace-nowrap px-6 py-4">
        {lead.transcript}
      </td>
      <td className="whitespace-nowrap px-6 py-4">{lead.createdAt}</td>
      <td className="sticky right-0 z-10 w-[170px] min-w-[170px] whitespace-nowrap border-l border-[#E5E7EB] bg-white px-6 py-4">
        <Button
          icon={Phone}
          variant="call"
          className="h-9 rounded-[9px] px-3.5 text-sm"
          onClick={(event) => event.stopPropagation()}
        >
          Trigger Call
        </Button>
      </td>
    </tr>
  );
}

export default LeadRow;
