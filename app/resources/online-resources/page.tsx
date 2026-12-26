import type { Metadata } from "next";
import ResourceGroups from "@/components/resource-card/ResourceGroups";
import { onlineResources } from "@/data/resources/online-resources";

export const metadata: Metadata = { title: "Online Resources" };

// Owner: Thanishkka
// To change the resources, edit data/resources/online-resources.ts.
export default function OnlineResourcesPage() {
  return (
    <>
      <h1>Online Resources</h1>
      <ResourceGroups groups={onlineResources} />
    </>
  );
}
