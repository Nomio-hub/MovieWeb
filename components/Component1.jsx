import React from "react";
import { Description } from "./Description";

export const Component1 = () => {
  return (
    <div className="w-full h-150 bg-[url('/wicked.jpg')] bg-cover bg-center relative">
      <div className="absolute ">
        <Description />
      </div>
    </div>
  );
};
