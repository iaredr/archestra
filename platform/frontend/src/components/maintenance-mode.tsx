import type React from "react";

interface MaintenanceModeProps {
  message: string;
}

/**
 * Full-screen maintenance page rendered when the deployment is in
 * maintenance mode. Intentionally self-contained (no providers, no client
 * hooks, no network calls) so it can be served even when downstream
 * services are unavailable.
 */
export const MaintenanceMode: React.FC<MaintenanceModeProps> = ({
  message,
}) => {
  return (
    <main
      aria-labelledby="maintenance-heading"
      className="flex min-h-screen items-center justify-center bg-background px-6 py-12"
    >
      <div className="max-w-lg text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Maintenance in progress
        </p>
        <h1
          id="maintenance-heading"
          className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl"
        >
          We&apos;ll be back shortly
        </h1>
        <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
          {message}
        </p>
      </div>
    </main>
  );
};
