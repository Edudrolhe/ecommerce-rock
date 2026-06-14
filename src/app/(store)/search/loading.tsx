import { Skeleton } from "@/src/components/skeleton"

export default function SearchLoading() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-6">
        <Skeleton className="h-100" />
        <Skeleton className="h-100" />
        <Skeleton className="h-100" />
        <Skeleton className="h-100" />
        <Skeleton className="h-100" />
      </div>
    </div>
  )
}
