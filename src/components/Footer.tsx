import { ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <a href="#home">Back to top <ArrowUp size={16}/></a>
      </div>
    </footer>
  );
}
