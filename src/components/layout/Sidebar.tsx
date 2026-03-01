import type { DayItemData } from "../../data/mock";
import DayItem from "../sidebar/DayItem";
import sidebarPanelOverlay from "../../assets/sidebar-panel-overlay.png";

type SidebarProps = {
  days: DayItemData[];
  activeDay: number;
  onChangeDay: (id: number) => void;
};

const Sidebar = ({ days, activeDay, onChangeDay }: SidebarProps) => (
  <aside
    style={{
      width: "240px",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      height: "100vh",
    }}
  >
    <div
      style={{
        position: "relative",
        height: "100%",
        borderRadius: "24px",
        overflow: "hidden",
        background: "#D4DBE8",
      }}
    >
      <img
        src={sidebarPanelOverlay}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
          opacity: 0.65,
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "120px",
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.45) 40%, rgba(255,255,255,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", padding: "12px 12px 18px" }}>
        <div
          style={{
            width: "36px",
            height: "4px",
            borderRadius: "999px",
            background: "rgba(255,255,255,0.6)",
            margin: "0 auto 14px",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {days.map((day) => (
            <DayItem
              key={day.id}
              label={day.label}
              status={day.status}
              isActive={activeDay === day.id}
              onClick={() => onChangeDay(day.id)}
            />
          ))}
        </div>
      </div>
    </div>
  </aside>
);

export default Sidebar;
