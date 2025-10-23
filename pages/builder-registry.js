import { Builder } from "@builder.io/react";
import dynamic from "next/dynamic";


export function init() {
Builder.registerComponent(
  dynamic(() => import("./counter")),
  {
    name: "Counter",
    inputs: [
      {
        name: "initialCount",
        type: "number",
      },
    ],
  }
);
console.log("counter registered");
}
