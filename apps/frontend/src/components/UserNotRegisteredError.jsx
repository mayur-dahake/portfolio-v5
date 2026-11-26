import React from "react";
import { AlertTriangle } from "lucide-react";

const UserNotRegisteredError = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-[var(--surface-page)] text-[var(--text-primary)]">
      <div className="max-w-md w-full p-8 rounded-xl bg-[var(--surface-card)] border border-[var(--hairline)] space-y-5">
        <div className="w-10 h-10 rounded-md bg-[var(--warning)]/15 text-[var(--warning)] flex items-center justify-center">
          <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">
            Access restricted
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            You are not registered to use this application. Please contact the
            administrator to request access.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-[var(--surface-page)] border border-[var(--hairline)] text-xs text-[var(--text-secondary)] space-y-1.5">
          <p className="font-medium text-[var(--text-primary)]">
            Troubleshooting
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Verify you are signed in with the right account</li>
            <li>Contact the administrator for access</li>
            <li>Try signing out and signing back in</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;
