import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";
import fireIconSrc from "../../assets/fire-icon.png";

type HeaderProps = {
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

const Header = ({ onToggleTheme }: HeaderProps) => (
  <header className="sticky top-0 z-20 bg-[hsl(var(--surface))]">
    <div className="flex h-[56px] items-center justify-between border-b border-[hsl(var(--border))] px-[20px] lg:px-[32px]">
      <div className="flex items-center gap-[8px]">
        <svg viewBox="0 0 28 28" fill="none" className="size-[26px]" aria-hidden>
          <circle cx="14" cy="14" r="3.5" fill="#8D6500" />
          <path d="M8.5 19.5a7.8 7.8 0 0 1 0-11" stroke="#8D6500" strokeWidth="2" strokeLinecap="round" />
          <path d="M19.5 8.5a7.8 7.8 0 0 1 0 11" stroke="#8D6500" strokeWidth="2" strokeLinecap="round" />
          <path d="M5.5 22.5a12.2 12.2 0 0 1 0-17" stroke="#8D6500" strokeWidth="2" strokeLinecap="round" />
          <path d="M22.5 5.5a12.2 12.2 0 0 1 0 17" stroke="#8D6500" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-[20px] leading-none font-[800] tracking-[-0.03em]">
          Backstage<span style={{ color: "#8D6500" }}>Pass</span>
        </span>
      </div>
      <div className="flex items-center gap-[10px]">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex h-[34px] min-w-[62px] items-center justify-center gap-[5px] rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--surface-muted))] px-[10px] text-[13px] leading-none text-[hsl(var(--text-secondary))] transition-all duration-200 hover:border-[hsl(var(--border-strong))]"
          title="Toggle theme"
        >
          <img src={fireIconSrc} alt="fire" className="size-[15px] object-contain" />
          <span className="font-[700] text-[hsl(var(--text-primary))]">30</span>
        </button>
        <button
          type="button"
          className="grid size-[34px] place-items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--surface))] text-[hsl(var(--text-secondary))] transition-all duration-200 hover:border-[hsl(var(--border-strong))]"
        >
          <Icon name="bell" className="size-[16px]" />
        </button>
        <Avatar
          src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80"
          alt="Current user avatar"
          className="size-[34px]"
        />
      </div>
    </div>

    <div className="flex h-[48px] items-center justify-between border-b border-[hsl(var(--border))] px-[16px] lg:px-[32px]">
      <div className="flex items-center gap-[10px]">
        <button
          type="button"
          className="flex items-center gap-[5px] text-[13px] leading-none font-[600] text-[hsl(var(--text-secondary))] transition-colors duration-200 hover:text-[hsl(var(--text-primary))]"
        >
          <Icon name="back" className="size-[16px]" />
          <span>Back</span>
        </button>
        <div className="h-[16px] w-px bg-[hsl(var(--border))]" aria-hidden="true" />
        <span className="text-[15px] leading-none font-[800] tracking-[-0.02em] text-[hsl(var(--text-primary))]">
          Day 1 of 9
        </span>
      </div>
      <div className="hidden items-center gap-[8px] md:flex">
        <span className="text-[13px] leading-none font-[600] tracking-[-0.01em] text-[hsl(var(--text-primary))]">
          9-Day Fitness Challenge
        </span>
        <button
          type="button"
          className="text-[hsl(var(--text-muted))] transition-colors hover:text-[hsl(var(--text-secondary))]"
        >
          <Icon name="info" className="size-[16px]" />
        </button>
      </div>
    </div>
  </header>
);

export default Header;
