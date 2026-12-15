import BottomNav from "./BottomNav";
import Navbar from "./Navbar";

/**
 * Top-level page shell providing the uniform canvas background, flex layout,
 * and shared site navigation (top bar, plus a bottom tab bar below xl).
 */
export default function PageWrapper({ children, backdrop = null, className = "", onConnect }) {
  return (
    <div className={`relative isolate min-h-screen overflow-x-clip bg-page text-primary ${className}`}>
      {backdrop}
      <div className="flex min-h-screen flex-col">
        <Navbar onConnect={onConnect} />
        <main className="flex-1">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
