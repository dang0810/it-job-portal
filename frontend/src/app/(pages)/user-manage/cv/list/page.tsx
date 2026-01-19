import { Metadata } from "next"
import { CVList } from "./CVList"

export const metadata: Metadata = {
  title: "Manage CVs sent",
  description: "Manage CVs sent description...",
}

export default function UserManageCVListPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container mx-auto px-[16px]">
          <h2 className="font-[700] sm:text-[28px] text-[24px] sm:w-auto w-[100%] text-[#121212] mb-[20px]">
            Manage CVs sent
          </h2>

          <CVList />

        </div>
      </div>
    </>
  )
}