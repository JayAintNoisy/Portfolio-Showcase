import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/providers/theme-provider";

import { Home } from "@/pages/Home";
import { Blog } from "@/pages/Blog";
import { BlogPost } from "@/pages/BlogPost";
import { BlogDate } from "@/pages/BlogDate";
import { Projects } from "@/pages/Projects";
import { ProjectCategory } from "@/pages/ProjectCategory";
import { Contact } from "@/pages/Contact";
import { About } from "@/pages/About";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/date" component={BlogDate} />
      <Route path="/blog/date/:year" component={BlogDate} />
      <Route path="/blog/date/:year/:month" component={BlogDate} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/projects" component={Projects} />
      <Route path="/projects/category/*" component={ProjectCategory} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
