"use client";

import React, { useState } from "react";
import {
  Bot,
  CalendarDays,
  HelpCircle,
  LayoutGrid,
  Map,
  ShieldAlert,
  User,
  Sun,
  Moon,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import { CampusBuddyIcon } from "@/components/icons";
import Notifications from "@/components/features/notifications";
import CampusQnA from "@/components/features/campus-qna";
import CampusMap from "@/components/features/campus-map";
import ProblemReport from "@/components/features/problem-report";
import Faq from "@/components/features/faq";
import Schedules from "@/components/features/schedules";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

type ActiveView =
  | "dashboard"
  | "qa"
  | "map"
  | "report"
  | "faq"
  | "schedules";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "qa", label: "AI Assistant", icon: Bot },
  { id: "schedules", label: "Schedules", icon: CalendarDays },
  { id: "map", label: "Campus Map", icon: Map },
  { id: "report", label: "Report Issue", icon: ShieldAlert },
  { id: "faq", label: "FAQ", icon: HelpCircle },
];

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");

  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardView setActiveView={setActiveView} />;
      case "qa":
        return <CampusQnA />;
      case "schedules":
        return <Schedules />;
      case "map":
        return <CampusMap />;
      case "report":
        return <ProblemReport />;
      case "faq":
        return <Faq />;
      default:
        return <DashboardView setActiveView={setActiveView} />;
    }
  };

  const getPageTitle = () => {
    return "SMART INFOCAMPUS";
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2 p-2">
            <CampusBuddyIcon className="size-8" />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold text-primary">Smart InfoCampus</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onClick={() => setActiveView(item.id as ActiveView)}
                  isActive={activeView === item.id}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-full flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <CampusBuddyIcon className="size-8" />
              <h1 className="text-xl font-semibold">
                {navItems.find(item => item.id === activeView)?.label}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggleButton />
              <Button variant="ghost" size="icon">
                <User />
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto bg-secondary/50">
            <div className="p-4 sm:p-6 lg:p-8">{renderView()}</div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

const QuickLinkButton = ({
  onClick,
  icon: Icon,
  label
}: {
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}) => (
  <button
    onClick={onClick}
    className="group relative flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-4 text-center transition-all hover:shadow-lg hover:-translate-y-1 overflow-hidden"
  >
    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-300 group-hover:w-full"></div>
    <div className="rounded-full bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
      <Icon className="size-8 text-primary transition-transform group-hover:scale-110" />
    </div>
    <span className="text-sm font-medium">{label}</span>
  </button>
);


const DashboardView = ({ setActiveView }: { setActiveView: (view: ActiveView) => void }) => (
  <div className="space-y-8">
    <div className="text-center">
      <h1 className="animate-text-gradient bg-gradient-to-r from-primary via-pink-500 to-orange-500 bg-[200%_auto] bg-clip-text text-5xl font-bold tracking-tight text-transparent">SMART INFOCAMPUS</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Your one-stop solution for navigating campus life.
      </p>
    </div>

    <Notifications />

    <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
      <QuickLinkButton onClick={() => setActiveView('qa')} icon={Bot} label="AI Assistant" />
      <QuickLinkButton onClick={() => setActiveView('schedules')} icon={CalendarDays} label="Schedules" />
      <QuickLinkButton onClick={() => setActiveView('map')} icon={Map} label="Campus Map" />
      <QuickLinkButton onClick={() => setActiveView('report')} icon={ShieldAlert} label="Report Issue" />
      <QuickLinkButton onClick={() => setActiveView('faq')} icon={HelpCircle} label="FAQ" />
    </div>
  </div>
);

function ThemeToggleButton() {
    const { theme, setTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}