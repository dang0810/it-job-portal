import { Metadata } from "next"
import { FormRegiter } from "./FormRegister"

export const metadata: Metadata = {
  title: "Register (User)",
  description: "Description of register page (User)",
}

export default function UserRegisterPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container mx-auto px-[16px]">
          <div className="border border-[#DEDEDE] rounded-[8px] py-[50px] px-[20px] max-w-[602px] mx-auto">
            <h1 className="font-[700] text-[20px] text-black text-center mb-[20px]">
              Register (User)
            </h1>
            <FormRegiter />
          </div>
        </div>
      </div>
    </>
  )
}