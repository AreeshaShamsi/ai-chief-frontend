function StatusBadge({ status }) {
  const styles = {
    "NOT CALLED": "bg-[#F1F5F9] text-[#0F172A]",
    CONNECTED: "bg-[#D1FAE5] text-[#008236]",
  };

  return (
    <span
      className={`inline-flex rounded-[9px] px-2.5 py-1.5 text-xs font-bold leading-none ${styles[status] ?? styles["NOT CALLED"]}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
