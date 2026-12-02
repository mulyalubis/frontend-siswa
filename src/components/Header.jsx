
import { GraduationCap } from "lucide-react";

function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-5">
        <div className="rounded-xl bg-indigo-100 p-3">
          <GraduationCap size={25} className="text-indigo-600" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Student Records
          </h1>
          <p className="text-sm text-gray-500">
            Student Data Management
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
