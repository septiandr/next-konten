"use client";

import { DotsLoader } from "@/components/DotsLoader";
import { LoadingButton } from "@/components/LoadingButton";
import { ProgressBar } from "@/components/ProgressBar";
import { PulseCircle } from "@/components/PulseCircle";
import { SkeletonCard } from "@/components/Skeleton";
import { Spinner } from "@/components/Spinner";

export default function Home() {
  return (
    <div className="h-screen w-screen">
      <div className="h-10 w-full bg-[#2E4057] mt-10 flex justify-center items-center">
                <h1 className="text-[#F5A623] font-bold text-2xl">Risanggalih</h1>
      </div>
      {/* <div className="h-10 w-full bg-[#F5A623] flex justify-center items-center">
        <h1 className="text-[#2E4057] font-bold text-2xl">Risanggalih</h1>
      </div> */}
      <div className="mt-10">
        <LoadingButton />
      </div>
      <div className="mt-10">
        <DotsLoader />
      </div>
      <div className="mt-10">
        <ProgressBar />
      </div>
      <div className="mt-10">
        <PulseCircle />
      </div>
      <div className="mt-10">
        <SkeletonCard />
      </div>
      <div className="mt-10">
        <Spinner />
      </div>
    </div>
  );
}
