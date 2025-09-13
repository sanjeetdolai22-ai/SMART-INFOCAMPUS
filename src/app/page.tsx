"use client";

import React, { useState } from "react";
import {
  Bot,
  HelpCircle,
  LayoutGrid,
  Map,
  ShieldAlert,
  Star,
  BookOpen,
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
import Recommendations from "@/components/features/recommendations";
import ProblemReport from "@/components/features/problem-report";
import Faq from "@/components/features/faq";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type ActiveView =
  | "dashboard"
  | "qa"
  | "map"
  | "recommendations"
  | "report"
  | "faq";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "qa", label: "AI Assistant", icon: Bot },
  { id: "map", label: "Campus Map", icon: Map },
  { id: "recommendations", label: "For You", icon: Star },
  { id: "report", label: "Report Issue", icon: ShieldAlert },
  { id: "faq", label: "FAQ", icon: HelpCircle },
];

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");

  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardView />;
      case "qa":
        return <CampusQnA />;
      case "map":
        return <CampusMap />;
      case "recommendations":
        return <Recommendations />;
      case "report":
        return <ProblemReport />;
      case "faq":
        return <Faq />;
      default:
        return <DashboardView />;
    }
  };

  const getPageTitle = () => {
    return navItems.find((item) => item.id === activeView)?.label || "Dashboard";
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2 p-2">
            <CampusBuddyIcon className="size-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold">Campus</span>
              <span className="text-sm text-muted-foreground -mt-1">Buddy</span>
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
          <header className="sticky top-0 z-10 flex h-16 items-center justify-center border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8 relative">
            <h1 className="font-headline text-4xl font-bold text-center">{getPageTitle()}</h1>
            <div className="absolute right-4 sm:right-6 lg:right-8">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto bg-secondary/50">
            <Notifications />
            <div className="p-4 sm:p-6 lg:p-8">{renderView()}</div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

const DashboardView = () => (
  <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Welcome to Campus Buddy!</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Your one-stop solution for navigating campus life. Ask questions, find
          your way around, discover events, and report issues, all in one
          place. Use the navigation on the left to get started.
        </p>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="text-primary" /> Quick Links
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <a href="#" className="text-primary hover:underline">Library Portal</a>
        <a href="#" className="text-primary hover:underline">Course Catalog</a>
        <a href="#" className="text-primary hover:underline">Campus Dining</a>
        <a href="#" className="text-primary hover:underline">Student Services</a>
      </CardContent>
    </Card>
  </div>
);
