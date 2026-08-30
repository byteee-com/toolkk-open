"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { ToolCard, ToolResult } from "@/components/tools/tool-ui";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRightLeft, Clock, Pause, Play, RotateCcw } from "lucide-react";
import { format, fromUnixTime, getUnixTime, add } from "date-fns";
import { CopyButton } from "@/components/tools/common/CopyButton";
import { useToolTracking } from "@/hooks/use-tool-tracking";

interface ToolInfo {
  id?: string | number;
  price?: number;
  title?: string;
  name?: string;
  icon?: string;
  slug?: string;
}

export default function UnixTimestampConverter({ toolInfo }: { toolInfo?: ToolInfo }) {
  const t = useTranslations("tool");

  // 工具埋点
  const { trackUsage } = useToolTracking({
    tool: toolInfo,
    debounceMs: 3000  // 3秒防抖，避免频繁上报
  });

  const [now, setNow] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [timestampInput, setTimestampInput] = useState("");
  const [datetimeInput, setDatetimeInput] = useState("");
  const [unit, setUnit] = useState<"s" | "ms">("s");

  // Timer for current time
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setNow(new Date());
      }, 1000) as unknown as NodeJS.Timeout;
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const currentTimestamp = Math.floor(now.getTime() / 1000);

  // 有结果时触发使用埋点
  useEffect(() => {
    if (timestampInput || datetimeInput) {
      trackUsage();
    }
  }, [timestampInput, datetimeInput, trackUsage]);

  const handleTimestampChange = (val: string) => {
    setTimestampInput(val);
    if (!val) {
      setDatetimeInput("");
      return;
    }

    try {
      const ts = parseInt(val);
      if (isNaN(ts)) return;

      const date = unit === "s" ? fromUnixTime(ts) : new Date(ts);
      setDatetimeInput(format(date, "yyyy-MM-dd HH:mm:ss"));
    } catch (e) {
      // Invalid timestamp
    }
  };

  const handleDatetimeChange = (val: string) => {
    setDatetimeInput(val);
    if (!val) {
      setTimestampInput("");
      return;
    }

    try {
      const date = new Date(val);
      if (isNaN(date.getTime())) return;

      const ts = unit === "s" ? getUnixTime(date) : date.getTime();
      setTimestampInput(ts.toString());
    } catch (e) {
      // Invalid date
    }
  };

  // Common quick actions
  const quickActions = [
    { label: t("common.hour"), value: { hours: 1 } },
    { label: t("common.day"), value: { days: 1 } },
    { label: t("common.week"), value: { weeks: 1 } },
    { label: t("common.month"), value: { months: 1 } },
    { label: t("common.year"), value: { years: 1 } },
  ];

  const handleQuickAction = (duration: any) => {
    const futureDate = add(new Date(), duration);
    const ts = unit === "s" ? getUnixTime(futureDate) : futureDate.getTime();
    setTimestampInput(ts.toString());
    setDatetimeInput(format(futureDate, "yyyy-MM-dd HH:mm:ss"));
  };

  return (
    <ToolCard>
      <div className="space-y-8">
        {/* Current Time Section */}
        <div className="rounded-2xl border bg-primary/5 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-background rounded-full border shadow-sm">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">{t("now")}</div>
              <div className="text-2xl font-mono font-bold tracking-tight flex items-center gap-2">
                <span>{currentTimestamp}</span>
                <CopyButton
                  text={currentTimestamp.toString()}
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 opacity-60 hover:opacity-100"
                  data-snapdom-ignore="true"
                />
              </div>
              <div className="text-sm text-muted-foreground font-mono flex items-center gap-2">
                <span>{format(now, "yyyy-MM-dd HH:mm:ss")}</span>
                <CopyButton
                  text={format(now, "yyyy-MM-dd HH:mm:ss")}
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6 opacity-60 hover:opacity-100"
                  data-snapdom-ignore="true"
                />
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsRunning(!isRunning)}
            className="rounded-full h-12 w-12"
          >
            {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>
        </div>

        {/* Converter Section */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border bg-muted/30 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <Label>{t("unit.second")} / {t("unit.millisecond")}</Label>
                <Select value={unit} onValueChange={(v: "s" | "ms") => {
                  setUnit(v);
                  // Recalculate if there's input
                  if (timestampInput) {
                    const ts = parseInt(timestampInput);
                    if (!isNaN(ts)) {
                      const newTs = v === "s" ? Math.floor(ts / 1000) : ts * 1000;
                      setTimestampInput(newTs.toString());
                    }
                  }
                }}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="s">{t("unit.second")}</SelectItem>
                    <SelectItem value="ms">{t("unit.millisecond")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timestamp">{t("timestamp")}</Label>
                <div className="flex gap-2">
                  <Input
                    id="timestamp"
                    value={timestampInput}
                    onChange={(e) => handleTimestampChange(e.target.value)}
                    placeholder={currentTimestamp.toString()}
                    className="font-mono"
                  />
                  <CopyButton
                    text={timestampInput || currentTimestamp.toString()}
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 opacity-60 hover:opacity-100"
                    data-snapdom-ignore="true"
                  />
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="datetime">{t("datetime")}</Label>
                <div className="flex gap-2">
                  <Input
                    id="datetime"
                    value={datetimeInput}
                    onChange={(e) => handleDatetimeChange(e.target.value)}
                    placeholder="YYYY-MM-DD HH:mm:ss"
                    className="font-mono"
                  />
                  <CopyButton
                    text={datetimeInput || format(now, "yyyy-MM-dd HH:mm:ss")}
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 opacity-60 hover:opacity-100"
                    data-snapdom-ignore="true"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border p-6">
              <h3 className="font-medium mb-4">{t("common.title")}</h3>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="justify-start"
                    onClick={() => handleQuickAction(action.value)}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

