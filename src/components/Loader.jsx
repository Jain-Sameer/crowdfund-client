import { LoaderCircle } from "lucide-react";

const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
    <div
      role="status"
      className="flex w-full max-w-sm items-start gap-3 rounded-2xl bg-card p-6 shadow-sheet"
    >
      <LoaderCircle
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
        className="mt-0.5 shrink-0 animate-spin text-primary"
      />
      <div>
        <p className="text-base font-medium">Waiting for the transaction</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Confirm it in your wallet and keep this page open
        </p>
      </div>
    </div>
  </div>
);

export default Loader;
