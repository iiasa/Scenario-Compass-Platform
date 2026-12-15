import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export type Resource = {
  title: string;
  description: string;
  href: string;
};

export function ResourceCards({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {resources.map((resource) => (
        <Link
          key={resource.title}
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-3 rounded-lg bg-stone-100 p-8 transition-colors hover:bg-stone-200"
        >
          <span className="flex items-center justify-between gap-4 text-2xl leading-8 font-semibold text-stone-900">
            {resource.title}
            <ArrowUpRight
              aria-hidden="true"
              className="text-burgundy size-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
          <span className="leading-6 text-stone-700">{resource.description}</span>
          <span className="text-burgundy text-sm font-medium [overflow-wrap:anywhere] underline decoration-1 underline-offset-2">
            {resource.href.replace(/^https:\/\//, "")}
          </span>
        </Link>
      ))}
    </div>
  );
}
