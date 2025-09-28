import React, { ReactNode } from "react";
import Navbar from "../../components/Navbar";

const layout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <main>
      <Navbar />
      {children}
    </main>
  );
};

export default layout;
