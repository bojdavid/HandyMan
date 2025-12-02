
export interface InputFieldProps{
    fieldName: string;
    type: "number"| "string" |"password" | "email" | "date";
    value: string|number;
    placeholder?: string;
    nameId: string; //this would be used as the ID
    onChange: (e:string)=> void;
    required: boolean

}

const InputField = ({fieldName, type, value, placeholder="enter a value", nameId, required=true, onChange}: InputFieldProps) => {
    if(type =="password"){
            return (
                <fieldset className='w-full flex flex-col  text-b3 gap-[8px] md:gap-[14px] '>
                    <label htmlFor={nameId} className="text-subtext-color" >{fieldName}</label>
                        <input name={nameId} 
                                onChange={(e) => onChange(e.target.value)} 
                                type={type} value={value} placeholder={placeholder} 
                                required
                                className='py-[15px] md:py-[27px] px-[24px] md:px-[40px] border-1 border-border-color  rounded-[1000px] placeholder:text-subtext-color ' />
                </fieldset>
            )
    }
   return (
                <fieldset className='w-full flex flex-col   text-b3 gap-[8px] md:gap-[14px] min-w-[100px]'>
                    <label htmlFor={nameId} className="text-subtext-color" >{fieldName}</label>
                        <input name={nameId} 
                                onChange={(e) => onChange(e.target.value)} 
                                type={type} value={value} 
                                placeholder={placeholder} 
                                required={required}
                                className='py-[15px] md:py-[27px] px-[24px] md:px-[40px] border-1 border-border-color  rounded-[1000px] placeholder:text-subtext-color ' />
                </fieldset>
            )
}

export default InputField