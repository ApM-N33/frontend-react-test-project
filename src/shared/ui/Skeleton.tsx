type Props = {
  length?: number
  className?: string
}

export default function Skeleton({ length = 6 }: Props) {
  return (
    <div className="flex flex-wrap gap-[3rem]">
      {Array.from({ length }).map((_, i) => {
        return (
          <div
            key={i}
            className="flex-[1_0_calc((100%/3)-3rem)] min-w-0 animate-pulse max-lg:flex-[1_0_calc((100%/2)-3rem)] max-md:flex-[1_0_calc((100%/1)-3rem)]"
          >
            <div className="h-[230px] mb-4 bg-gray-300 rounded animate-pulse"></div>
            <div className="flex flex-col gap-4">
              <div className="bg-gray-300 w-full h-4 rounded animate-pulse"></div>
              <div className="bg-gray-300 w-full h-4 rounded animate-pulse"></div>
              <div className="bg-gray-300 w-full h-4 rounded animate-pulse"></div>
              <div className="bg-gray-300 w-full h-4 rounded animate-pulse"></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
