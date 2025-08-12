import { Button } from "@/components/atoms/Button";
import { SearchBar } from "./SearchBar";

const Header = () => {
  return (
    <header className="h-14 bg-white shadow-2xs border-b justify-between flex items-center px-4 border-r-blue-500">
      <div />
      <SearchBar />
      <Button variant="secondary" color="red">
        Sign out
      </Button>
    </header>
  );
};

export { Header };
