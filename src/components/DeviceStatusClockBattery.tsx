import React, { useEffect, useState } from 'react';
import { Battery, BatteryCharging, Calendar, Clock } from 'lucide-react';

interface BatteryManagerLike {
  level: number;
  charging: boolean;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

declare global {
  interface Window {
    OsiDeviceBridge?: {
      getBatteryJson?: () => string;
    };
  }
}

interface DeviceStatusSnapshot {
  timeText: string;
  dateShort: string;
  dateFull: string;
  batteryPct: number | null;
  charging: boolean;
}

function readTimeAndDate(now: Date): Pick<DeviceStatusSnapshot, 'timeText' | 'dateShort' | 'dateFull'> {
  try {
    const timeText = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const dateShort = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
    });
    const dateFull = now.toLocaleDateString('id-ID', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    return { timeText, dateShort, dateFull };
  } catch {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return {
      timeText: `${hh}:${mm}`,
      dateShort: `${dd}/${mo}`,
      dateFull: `${dd}/${mo}/${yyyy}`,
    };
  }
}

function readAndroidNativeBattery(): { pct: number; charging: boolean } | null {
  try {
    const raw = window.OsiDeviceBridge?.getBatteryJson?.();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { level?: unknown; charging?: unknown };
    if (typeof parsed.level === 'number' && parsed.level >= 0 && parsed.level <= 100) {
      return {
        pct: Math.round(parsed.level),
        charging: Boolean(parsed.charging),
      };
    }
  } catch {
    // ignore bridge parse errors
  }
  return null;
}

export const DeviceStatusClockBattery: React.FC = React.memo(() => {
  const [snapshot, setSnapshot] = useState<DeviceStatusSnapshot>(() => {
    const { timeText, dateShort, dateFull } = readTimeAndDate(new Date());
    const nativeBat = typeof window !== 'undefined' ? readAndroidNativeBattery() : null;
    return {
      timeText,
      dateShort,
      dateFull,
      batteryPct: nativeBat ? nativeBat.pct : null,
      charging: nativeBat ? nativeBat.charging : false,
    };
  });

  useEffect(() => {
    let active = true;
    let batteryRef: BatteryManagerLike | null = null;

    const refreshClockAndNativeBattery = () => {
      if (!active) return;
      const { timeText, dateShort, dateFull } = readTimeAndDate(new Date());
      const nativeBat = readAndroidNativeBattery();
      setSnapshot((prev) => ({
        timeText,
        dateShort,
        dateFull,
        batteryPct: nativeBat ? nativeBat.pct : prev.batteryPct,
        charging: nativeBat ? nativeBat.charging : prev.charging,
      }));
    };

    const syncBrowserBattery = () => {
      if (!active || !batteryRef) return;
      const nativeBat = readAndroidNativeBattery();
      if (nativeBat) {
        setSnapshot((prev) => ({
          ...prev,
          batteryPct: nativeBat.pct,
          charging: nativeBat.charging,
        }));
        return;
      }
      const pct = Math.max(0, Math.min(100, Math.round(batteryRef.level * 100)));
      const charging = Boolean(batteryRef.charging);
      setSnapshot((prev) =>
        prev.batteryPct === pct && prev.charging === charging
          ? prev
          : { ...prev, batteryPct: pct, charging }
      );
    };

    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryManagerLike> };
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((bat) => {
          if (!active) return;
          batteryRef = bat;
          syncBrowserBattery();
          bat.addEventListener?.('levelchange', syncBrowserBattery);
          bat.addEventListener?.('chargingchange', syncBrowserBattery);
        })
        .catch(() => {
          // ignore unsupported browser battery API
        });
    }

    const timer = window.setInterval(() => {
      refreshClockAndNativeBattery();
      syncBrowserBattery();
    }, 15000);

    return () => {
      active = false;
      window.clearInterval(timer);
      if (batteryRef) {
        batteryRef.removeEventListener?.('levelchange', syncBrowserBattery);
        batteryRef.removeEventListener?.('chargingchange', syncBrowserBattery);
      }
    };
  }, []);

  const batteryColorClass =
    snapshot.batteryPct === null
      ? 'text-stone-500 dark:text-stone-400'
      : snapshot.charging
        ? 'text-emerald-700 dark:text-emerald-400'
        : snapshot.batteryPct <= 20
          ? 'text-rose-700 dark:text-rose-400'
          : 'text-stone-700 dark:text-stone-300';

  return (
    <div
      className="inline-flex items-center gap-2 sm:gap-2.5 font-mono tabular-nums text-[11px] sm:text-xs text-stone-700 dark:text-stone-300 shrink-0"
      title={`Waktu & Status Perangkat: ${snapshot.dateFull} · ${snapshot.timeText}${snapshot.batteryPct !== null ? ` · Baterai ${snapshot.batteryPct}%` : ''}`}
      aria-label="Jam, tanggal, dan status baterai perangkat"
    >
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <Calendar className="w-3 h-3 text-stone-500 dark:text-stone-400 shrink-0" />
        <span className="sm:hidden">{snapshot.dateShort}</span>
        <span className="hidden sm:inline">{snapshot.dateFull}</span>
      </span>
      <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">
        ·
      </span>
      <span className="inline-flex items-center gap-1 font-semibold text-stone-900 dark:text-stone-100 whitespace-nowrap">
        <Clock className="w-3 h-3 text-stone-500 dark:text-stone-400 shrink-0" />
        <span>{snapshot.timeText}</span>
      </span>
      {snapshot.batteryPct !== null && (
        <>
          <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">
            ·
          </span>
          <span className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${batteryColorClass}`}>
            {snapshot.charging ? (
              <BatteryCharging className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Battery className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {snapshot.batteryPct}%{snapshot.charging ? '+' : ''}
            </span>
          </span>
        </>
      )}
    </div>
  );
});
