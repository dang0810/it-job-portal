/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import JustValidate from "just-validate";
import { useEffect } from "react";
import { Toaster, toast } from 'sonner';

export const FormApply = (props: {
  jobId: string
}) => {
  const { jobId } = props;

  useEffect(() => {
    const validator = new JustValidate("#applyForm");

    validator
      .addField('#fullName', [
        {
          rule: 'required',
          errorMessage: 'Please enter your full name!'
        },
        {
          rule: 'minLength',
          value: 5,
          errorMessage: 'Full name must be at least 5 characters!',
        },
        {
          rule: 'maxLength',
          value: 50,
          errorMessage: 'Full name must not exceed 50 characters!',
        },
      ])
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Please enter your email!',
        },
        {
          rule: 'email',
          errorMessage: 'Email is not in the correct format!',
        },
      ])
      .addField('#phone', [
        {
          rule: 'required',
          errorMessage: 'Please enter your phone number!'
        },
        {
          rule: 'customRegexp',
          value: /(84|0[3|5|7|8|9])+([0-9]{8})\b/g,
          errorMessage: 'Phone number is not in the correct format!'
        },
      ])
      .addField('#fileCV', [
        {
          rule: 'required',
          errorMessage: 'Please select a CV file!',
        },
        {
          validator: (value: any, fields: any) => {
            const file = fields['#fileCV']?.elem?.files?.[0];
            if (!file) return false;
            return file.type === 'application/pdf';
          },
          errorMessage: 'File must be in PDF format!',
        },
        {
          validator: (value: any, fields: any) => {
            const file = fields['#fileCV']?.elem?.files?.[0];
            if (!file) return false;
            return file.size <= 5 * 1024 * 1024; // 5MB = 5 * 1024 KB * 1024 bytes
          },
          errorMessage: 'File size must not exceed 5MB!',
        },
      ])
      .onSuccess((event: any) => {
        const fullName = event.target.fullName.value;
        const email = event.target.email.value;
        const phone = event.target.phone.value;
        const fileCV = event.target.fileCV.files[0];

        // Tạo FormData
        const formData = new FormData();
        formData.append("jobId", jobId);
        formData.append("fullName", fullName);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("fileCV", fileCV);

        fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply`, {
          method: "POST",
          body: formData
        })
          .then(res => res.json())
          .then(data => {
            if (data.code === "error") {
              toast.error(data.message);
            }

            if (data.code === "success") {
              toast.success(data.message);
              event.target.reset();
            }
          })
      })
  }, []);

  return (
    <>
      <Toaster richColors position="top-right" />
      <form id="applyForm" action="" className="">
        <div className="mb-[15px]">
          <label htmlFor="fullName" className="block font-[500] text-[14px] text-black mb-[5px]">
            Full name *
          </label>
          <input type="text" name="fullName" id="fullName" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black" />
        </div>
        <div className="mb-[15px]">
          <label htmlFor="email" className="block font-[500] text-[14px] text-black mb-[5px]">
            Email *
          </label>
          <input type="email" name="email" id="email" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black" />
        </div>
        <div className="mb-[15px]">
          <label htmlFor="phone" className="block font-[500] text-[14px] text-black mb-[5px]">
            Phone number *
          </label>
          <input type="text" name="phone" id="phone" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black" />
        </div>
        <div className="mb-[15px]">
          <label htmlFor="fileCV" className="block font-[500] text-[14px] text-black mb-[5px]">
            File CV PDF *
          </label>
          <input type="file" name="fileCV" id="fileCV" accept="application/pdf" className="" />
        </div>
        <button className="w-[100%] h-[48px] rounded-[4px] bg-[#0088FF] font-[700] text-[16px] text-white">
          Send CV
        </button>
      </form>
    </>
  )
}