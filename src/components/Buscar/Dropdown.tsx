import { ChevronDown } from "lucide-react";
import { useRef} from "react";
import { useClickOutside } from "../../hooks/useClickOutside";

type Props = {
  label: string;
  openDropdown: string;
  dropdownName: string
  toggleDropdown: (dropdownName: string) => void
  children: React.ReactNode;
};

export const Dropdown = ({ label, openDropdown, dropdownName, toggleDropdown, children }: Props) => {
  
  const ref = useRef<HTMLDivElement | null>(null);

  useClickOutside(ref, () => {
    if (openDropdown === dropdownName) {
      toggleDropdown("");
    }
  }, openDropdown === dropdownName);
  
  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        onClick={() => toggleDropdown(dropdownName)}
        className="inline-flex font-semibold items-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 transition"
      >
        {label}
        <ChevronDown className="ml-2 h-4 w-4" />
      </button>
      {openDropdown === dropdownName && (
        <div className="absolute mt-2 z-10 bg-white border border-gray-200 rounded-lg shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
};
