import Skeleton from "./common/Skeleton";

import { READING_POSITIONS } from "../constants/tarot";

function ReadingSkeleton() {
  return (
    <div role="status" className="mx-auto max-w-2xl">
      <span className="sr-only">Loading the tarot deck. Please wait.</span>

      <div aria-hidden="true" className="grid grid-cols-3 gap-3 sm:gap-6">
        {READING_POSITIONS.map((position) => (
          <div key={position} className="flex flex-col items-center gap-4">
            <Skeleton className="h-3 w-16 max-w-full" />

            <Skeleton
              className="
                aspect-[2/3]
                w-full max-w-48
                rounded-xl
              "
            />
          </div>
        ))}
      </div>

      <p aria-hidden="true" className="mt-6 text-center text-sm text-muted">
        Preparing the tarot deck...
      </p>
    </div>
  );
}

export default ReadingSkeleton;
