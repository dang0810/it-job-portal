import { Metadata } from "next"
import { SearchContainer } from "./SearchContainer"

export const metadata: Metadata = {
  title: "Search result",
  description: "Search result description...",
}

export default function SearchPage() {
  return (
    <>
      {/* Search result */}
      <div className="py-[60px]">
        <SearchContainer />
      </div>
      {/* End search result */}
    </>
  )
}