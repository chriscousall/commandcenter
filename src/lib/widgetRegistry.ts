import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { Cloud, TrendingUp, MessageSquare, Rss, type LucideIcon } from "lucide-react";

export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  defaultSize: { w: number; h: number; minW: number; minH: number };
  component: LazyExoticComponent<ComponentType>;
}

const widgets: WidgetDefinition[] = [
  {
    id: "weather",
    name: "Weather",
    description: "Live weather conditions and 7-day forecast",
    icon: Cloud,
    defaultSize: { w: 4, h: 5, minW: 2, minH: 2 },
    component: lazy(() =>
      import("@/components/weather/WeatherWidget").then((m) => ({
        default: m.WeatherWidget,
      }))
    ),
  },
  {
    id: "crypto",
    name: "Markets",
    description: "Real-time cryptocurrency prices and trends",
    icon: TrendingUp,
    defaultSize: { w: 4, h: 8, minW: 3, minH: 5 },
    component: lazy(() =>
      import("@/components/crypto/CryptoWidget").then((m) => ({
        default: m.CryptoWidget,
      }))
    ),
  },
  {
    id: "chat",
    name: "Assistant",
    description: "Chat panel for quick conversations",
    icon: MessageSquare,
    defaultSize: { w: 8, h: 10, minW: 4, minH: 6 },
    component: lazy(() =>
      import("@/components/chat/ChatPanel").then((m) => ({
        default: m.ChatPanel,
      }))
    ),
  },
  {
    id: "rss",
    name: "Feeds",
    description: "RSS feed reader with tag filtering",
    icon: Rss,
    defaultSize: { w: 12, h: 8, minW: 4, minH: 5 },
    component: lazy(() =>
      import("@/components/rss/RssFeedPanel").then((m) => ({
        default: m.RssFeedPanel,
      }))
    ),
  },
];

export const widgetRegistry: ReadonlyArray<WidgetDefinition> = widgets;

export function getWidgetDef(id: string): WidgetDefinition | undefined {
  return widgets.find((w) => w.id === id);
}
