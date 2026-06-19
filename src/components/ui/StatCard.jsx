function StatCard({ label, value, icon: Icon }) {
  return (
    <article className="relative h-[132px] rounded-2xl border border-[#D7DCE3] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="absolute right-[22px] top-[22px] flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#60718A]">
        <Icon size={21} strokeWidth={2.2} />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.04em] text-[#60718A]">
        {label}
      </p>
      <p className="mt-5 text-[42px] font-bold leading-none text-black">
        {value}
      </p>
    </article>
  );
}

export default StatCard;
