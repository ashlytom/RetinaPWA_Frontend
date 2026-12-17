"use client";

import { card, ErrorBanner, fmt, PageTitle, useAdminData } from "@/components/admin/shared";
import StatusBadge from "@/components/ui/StatusBadge";
import { listFeatures, setFeature, type Feature } from "@/services/admin";

const MASTER = "conditions";

export default function FeaturesPage() {
  const features = useAdminData(listFeatures);
  const all = features.data?.features ?? [];
  const masterOff = all.find((f) => f.key === MASTER)?.enabled === false;
  const serverOff = features.data?.server_disabled ?? false;

  const toggle = (f: Feature, enabled: boolean) =>
    void features.act(() => setFeature(f.key, enabled)).catch((e) => features.setError(e.message));

  return (
    <>
      <PageTitle title="Features" />
      <p className="text-sm text-muted">
        Experimental screening shown in results beside diabetic retinopathy grading. It is an early model that often
        flags healthy eyes and misses disease. Changes apply from the next analysis, for everyone. Diabetic retinopathy
        grading is not affected.
      </p>
      <ErrorBanner message={features.error} />
      {serverOff && (
        <p role="status" className="rounded-lg border border-warn-line bg-warn-bg p-3 text-sm text-warn-fg">
          Turned off by a server setting (DR_CONDITIONS_ENABLED). These switches have no effect until it is removed.
        </p>
      )}
      <ul className="space-y-3">
        {all.map((f) => (
          <li key={f.key} className={`${card} ${f.key === MASTER ? "" : "ml-4"}`}>
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span>
                <span className="block text-sm font-semibold">{f.label}</span>
                <span className="block text-xs text-muted">
                  {f.updated_by ? `Changed by ${f.updated_by}, ${fmt(f.updated_at)}` : "Not changed yet"}
                </span>
              </span>
              <span className="flex items-center gap-3">
                <StatusBadge tone={f.enabled && !serverOff && !(masterOff && f.key !== MASTER) ? "ok" : "warn"}>
                  {f.enabled && !serverOff && !(masterOff && f.key !== MASTER) ? "Shown" : "Hidden"}
                </StatusBadge>
                <input
                  type="checkbox"
                  role="switch"
                  className="h-5 w-5"
                  checked={f.enabled}
                  disabled={features.busy}
                  onChange={(e) => toggle(f, e.target.checked)}
                />
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
