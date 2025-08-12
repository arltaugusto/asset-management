import { Header } from "@/components/organism/Header";
import { Outlet } from "react-router";

const HeaderLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export { HeaderLayout };
