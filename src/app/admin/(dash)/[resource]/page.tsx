"use client";
import Link from "next/link";
import { getResource } from "@/lib/admin/resources";
import { ResourceManager } from "@/components/admin/ResourceManager";

export default function ResourcePage({ params }: { params: { resource: string } }) {
  const resource = getResource(params.resource);
  if (!resource)
    return (
      <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
        <p className="text-slate-600">This section does not exist.</p>
        <Link href="/admin" className="mt-4 inline-block font-semibold text-navy-700 underline">Back to dashboard</Link>
      </div>
    );
  return <ResourceManager key={resource.slug} resource={resource} />;
}
