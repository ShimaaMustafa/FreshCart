// import React from 'react'

// export default function LoadingScreen() {
//   return (
//     <div>loading...</div>
//   )
// }
import { Spinner } from "@/components/ui/spinner";

export const title = "Inline with Text";

const Example = () => (
  <div className="flex items-center justify-around py-32">
    <div className="flex items-center gap-2">
    <Spinner className="size-6 text-gray-900" />
    <span className="text-xl text-gray-900">Loading...</span>
  </div>
  </div>
);

export default Example;