"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Gamepad2,
  Megaphone,
  Wallet,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronLeft,
  UserCircle,
  Eye,
  CreditCard,
  ScrollText,
  Table2,
  Dice5,
  Monitor,
  SlidersHorizontal,
  Target,
  ListChecks,
  ScanEye,
  Bell,
  FileText,
  Image,
  Headphones,
  ArrowDownToLine,
  ArrowUpFromLine,
  WalletCards,
  Landmark,
  UserPlus,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  UserCog,
  ClipboardList,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface MenuGroup {
  label: string;
  icon: React.ReactNode;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    label: "User Management",
    icon: <Users className="h-4 w-4" />,
    items: [
      { label: "User List", href: "/user/list", icon: <UserCircle className="h-4 w-4" /> },
      { label: "User Insights", href: "/user/insights", icon: <Eye className="h-4 w-4" /> },
      { label: "Wallets", href: "/user/wallets", icon: <CreditCard className="h-4 w-4" /> },
      { label: "Login Logs", href: "/user/login-logs", icon: <ScrollText className="h-4 w-4" /> },
    ],
  },
  {
    label: "Game Management",
    icon: <Gamepad2 className="h-4 w-4" />,
    items: [
      { label: "Tables", href: "/game/tables", icon: <Table2 className="h-4 w-4" /> },
      { label: "Rounds", href: "/game/rounds", icon: <Dice5 className="h-4 w-4" /> },
      { label: "Board", href: "/game/board", icon: <Monitor className="h-4 w-4" /> },
      { label: "Control Room", href: "/game/control-room", icon: <SlidersHorizontal className="h-4 w-4" /> },
      { label: "Result Adjustment", href: "/game/result-adjustment", icon: <Target className="h-4 w-4" /> },
      { label: "Bet Options", href: "/game/bet-options", icon: <ListChecks className="h-4 w-4" /> },
      { label: "User Bets", href: "/game/user-bets", icon: <DollarSign className="h-4 w-4" /> },
      { label: "Dice Recognition Logs", href: "/game/dice-recognition-logs", icon: <ScanEye className="h-4 w-4" /> },
    ],
  },
  {
    label: "Operations",
    icon: <Megaphone className="h-4 w-4" />,
    items: [
      { label: "Announcements", href: "/operation/announcements", icon: <Bell className="h-4 w-4" /> },
      { label: "Terms", href: "/operation/terms", icon: <FileText className="h-4 w-4" /> },
      { label: "Banners", href: "/operation/banners", icon: <Image className="h-4 w-4" /> },
      { label: "Customer Service", href: "/operation/customer-service", icon: <Headphones className="h-4 w-4" /> },
    ],
  },
  {
    label: "Finance",
    icon: <Wallet className="h-4 w-4" />,
    items: [
      { label: "Deposits", href: "/finance/deposit", icon: <ArrowDownToLine className="h-4 w-4" /> },
      { label: "Withdrawals", href: "/finance/withdraw", icon: <ArrowUpFromLine className="h-4 w-4" /> },
      { label: "Wallet Adjustments", href: "/finance/wallet-adjustments", icon: <WalletCards className="h-4 w-4" /> },
      { label: "Payment Gateways", href: "/finance/payment-gateways", icon: <Landmark className="h-4 w-4" /> },
    ],
  },
  {
    label: "Reports",
    icon: <BarChart3 className="h-4 w-4" />,
    items: [
      { label: "New Users", href: "/report/new-users", icon: <UserPlus className="h-4 w-4" /> },
      { label: "Deposits", href: "/report/deposits", icon: <ArrowDownToLine className="h-4 w-4" /> },
      { label: "Withdrawals", href: "/report/withdrawals", icon: <ArrowUpFromLine className="h-4 w-4" /> },
      { label: "Bets", href: "/report/bets", icon: <TrendingUp className="h-4 w-4" /> },
      { label: "Platform P&L", href: "/report/platform-pnl", icon: <DollarSign className="h-4 w-4" /> },
    ],
  },
  {
    label: "System",
    icon: <Settings className="h-4 w-4" />,
    items: [
      { label: "Roles", href: "/system/roles", icon: <ShieldCheck className="h-4 w-4" /> },
      { label: "Admins", href: "/system/admins", icon: <UserCog className="h-4 w-4" /> },
      { label: "Admin Log", href: "/system/admin-log", icon: <ClipboardList className="h-4 w-4" /> },
      { label: "Config", href: "/system/config", icon: <Wrench className="h-4 w-4" /> },
    ],
  },
];

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    menuGroups.forEach((g) => {
      initial[g.label] = g.items.some((item) => pathname.startsWith(item.href));
    });
    return initial;
  });

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <aside
      className={cn(
        "h-screen border-r border-border bg-sidebar flex flex-col transition-all duration-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-14 px-4 border-b border-border">
        {!collapsed && <span className="font-semibold text-lg text-primary">LK68 Admin</span>}
        <button onClick={onToggle} className="p-1 rounded hover:bg-accent">
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {/* Dashboard link */}
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-4 py-2 text-sm hover:bg-accent rounded-md mx-2",
            pathname === "/" && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
          )}
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        {/* Menu groups */}
        {menuGroups.map((group) => (
          <div key={group.label} className="mt-1">
            <button
              onClick={() => toggleGroup(group.label)}
              className="flex items-center justify-between w-full px-4 py-2 text-sm text-muted-foreground hover:bg-accent rounded-md mx-0 hover:text-foreground"
            >
              <span className="flex items-center gap-3 pl-2">
                {group.icon}
                {!collapsed && <span>{group.label}</span>}
              </span>
              {!collapsed && (
                <ChevronDown
                  className={cn("h-3 w-3 transition-transform", openGroups[group.label] && "rotate-180")}
                />
              )}
            </button>

            {!collapsed && openGroups[group.label] && (
              <div className="ml-4 space-y-0.5">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-1.5 text-sm rounded-md mx-2 hover:bg-accent",
                      pathname === item.href && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
