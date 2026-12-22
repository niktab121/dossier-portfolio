import {
  Activity,
  Award,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  CalendarClock,
  Code2,
  Crosshair,
  Download,
  FileSearch,
  FileText,
  Flag,
  FolderGit2,
  GraduationCap,
  Hourglass,
  Laptop,
  Lock,
  Mail,
  MailWarning,
  Network,
  Radar,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Target,
  Terminal,
  Trophy,
  User,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/content";

/**
 * Maps the icon keys used by content files to Lucide components.
 *
 * Content files store strings ("shield"), not JSX, so they stay pure data.
 * Adding a new icon: extend `IconName` in `src/types/content.ts`, then add the
 * matching entry here - the Record type makes a missing entry a compile error.
 */
const iconMap: Record<IconName, LucideIcon> = {
  activity: Activity,
  award: Award,
  badge: BadgeCheck,
  book: BookOpen,
  bot: Bot,
  briefcase: Briefcase,
  calendar: CalendarClock,
  code: Code2,
  crosshair: Crosshair,
  download: Download,
  file: FileText,
  "file-search": FileSearch,
  flag: Flag,
  folder: FolderGit2,
  graduation: GraduationCap,
  hourglass: Hourglass,
  laptop: Laptop,
  lock: Lock,
  mail: Mail,
  "mail-warning": MailWarning,
  network: Network,
  radar: Radar,
  search: Search,
  shield: Shield,
  "shield-alert": ShieldAlert,
  "shield-check": ShieldCheck,
  target: Target,
  terminal: Terminal,
  trophy: Trophy,
  user: User,
  users: Users,
  wrench: Wrench,
};

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Component = iconMap[name] ?? Terminal;
  return <Component className={className} aria-hidden="true" />;
}
