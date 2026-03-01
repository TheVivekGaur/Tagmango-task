import type { ReactNode } from "react";
import type { DayItemData } from "../../data/mock";
import Header from "./Header";
import Sidebar from "./Sidebar";

type LayoutProps = {
  children: ReactNode;
  days: DayItemData[];
  activeDay: number;
  isDarkMode: boolean;
  onChangeDay: (id: number) => void;
  onToggleTheme: () => void;
};

const Layout = ({
  children,
  days,
  activeDay,
  isDarkMode,
  onChangeDay,
  onToggleTheme,
}: LayoutProps) => (
  <div className="min-h-screen bg-[hsl(var(--page-bg))]">
    <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
    <div className="max-w-[1280px]">
      <main className="flex flex-col gap-4 py-4 lg:grid lg:grid-cols-[240px_1fr] lg:items-start lg:gap-x-8 lg:py-6">
        <Sidebar days={days} activeDay={activeDay} onChangeDay={onChangeDay} />
        <section className="w-full max-w-[680px] space-y-4 ml-40">
          {children}
        </section>
      </main>
    </div>
  </div>
);

export default Layout;
