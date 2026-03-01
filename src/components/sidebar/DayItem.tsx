import Icon from "../ui/Icon";

type DayItemProps = {
  label: string;
  status: "active" | "locked" | "completed";
  isActive?: boolean;
  onClick?: () => void;
};

const DayItem = ({ label, status, isActive, onClick }: DayItemProps) => {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";

  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      style={{
        height: "48px",
        borderRadius: "999px",
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: isActive ? "#ffffff" : "transparent",
        boxShadow: isActive ? "0 6px 14px rgba(0,0,0,0.10)" : "none",
        color: isLocked ? "#7C8798" : "#111827",
        cursor: isLocked ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        if (!isLocked && !isActive) {
          e.currentTarget.style.background = "rgba(255,255,255,0.5)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "transparent";
        }
      }}
    >
      <span
        style={{
          fontSize: "14px",
          fontWeight: isActive ? 600 : 500,
        }}
      >
        {label}
      </span>

      {isCompleted && <Icon name="check" className="size-5 text-[#22C55E]" />}

      {isLocked && <Icon name="lock" className="size-5 text-[#6B7280]" />}
    </button>
  );
};

export default DayItem;
