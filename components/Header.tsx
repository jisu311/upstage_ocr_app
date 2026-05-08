import { Receipt, Plus } from "lucide-react";

type HeaderProps = {
  onUploadClick?: () => void;
};

export default function Header({ onUploadClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <a
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          <Receipt className="h-6 w-6" aria-hidden="true" />
          <span>Receipt Tracker</span>
        </a>

        <button
          type="button"
          onClick={onUploadClick}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          영수증 추가
        </button>
      </div>
    </header>
  );
}
