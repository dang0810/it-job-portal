import { Metadata } from "next"
import { FormProfile } from "./FormProfile"

export const metadata: Metadata = {
  title: "Personal information",
  description: "Personal information description...",
}

export default function UserManageProfilePage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container mx-auto px-[16px]">
          <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <h1 className="font-[700] text-[20px] text-black mb-[20px]">
              Personal information
            </h1>
            <FormProfile />
          </div>
        </div>
      </div>
    </>
  )
}