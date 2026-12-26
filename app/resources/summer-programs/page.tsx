import type { Metadata } from "next";
import ResourceGroups from "@/components/resource-card/ResourceGroups";
import { summerPrograms } from "@/data/resources/summer-programs";

export const metadata: Metadata = { title: "Summer Programs" };

// Owner: Thanishkka
// To change the programs, edit data/resources/summer-programs.ts.
export default function SummerProgramsPage() {
  return (
    <>
      <h1>Summer Programs</h1>
      <ResourceGroups groups={summerPrograms} />
    </>
  );
}
