import { ReactNode } from "react";
import CLNavbar from "./CLNavbar";
import CLFooter from "./CLFooter";
import SEOHead from "@/components/SEOHead";

interface Props { title: string; description: string; path: string; children: ReactNode; }
const PageShell = ({ title, description, path, children }: Props) => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead title={title} description={description} path={path} />
    <CLNavbar />
    <main>{children}</main>
    <CLFooter />
  </div>
);
export default PageShell;
