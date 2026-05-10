import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

// Auth pages (login, signup, forgot password) use this layout
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen overflow-y-auto relative">
      {/* Language switcher in top-right corner */}
      {/* <div className="absolute top-4 right-4 z-50">
        <LanguageSwitcher />
      </div> */}
      {children}
    </div>
  );
}
