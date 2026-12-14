import { inter, mulish } from "./fonts";
import InlineScript from "@/components/common/InlineScript";
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY } from "@/constants/theme";
import "./globals.css";

export const metadata = {
  title: "Edge Market",
  description: "Explore prediction markets on real world events, crypto, sports and more.",
};

// Runs before the first paint so a saved light/dark choice doesn't flash.
const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t===${JSON.stringify(THEMES.light)}||t===${JSON.stringify(
  THEMES.dark,
)})document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${inter.variable} ${mulish.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-full flex-col bg-page font-sans text-primary">
        {children}
      </body>
    </html>
  );
}
