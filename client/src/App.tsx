import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider,useTheme } from "./contexts/ThemeContext";
import AuthPage from "./pages/AuthPage";
import Home from "./pages/Home";
import { Button } from "@/components/ui/button"; // Assuming Button component is available
import { Moon, Sun } from "lucide-react";
// --- CENTRALIZED THEME SWITCHER COMPONENT ---
function ThemeSwitcher() {
  // Use the hook to get the theme state and the toggle function
  // The useTheme hook must be called inside the ThemeProvider context.
  const { theme, toggleTheme } = useTheme();

  

  return (
    // **FIXED POSITIONING** ensures it appears above all pages.
    <Button
      variant="ghost" 
      size="icon"
      onClick={toggleTheme}
      type="button"
      className="fixed top-4 right-4 z-50" // Ensures visibility and placement
      aria-label="Toggle theme"
    >
      {/* Display Sun icon (to indicate clicking will switch to light) for dark mode, and Moon for light mode. */}
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}
function Router() {
  return (
    <Switch>
      <Route path={"/"} component={AuthPage} />
      <Route path={"/home"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          {/* THE BUTTON IS HERE: OUTSIDE THE ROUTER */}
          <ThemeSwitcher />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
