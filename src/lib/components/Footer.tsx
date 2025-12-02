

const Footer = () => {
  const currentYear: number = new Date().getFullYear();
  return (
    <footer className="flex flex-col items-center bg-[#F7F7F7] gap-[14px] md:gap-[24px] py-[50px] md:py-[80px]">
      <div className="flex gap-[14px]">  
          <div className="w-[50px] h-[50px] bg-primary rounded-full"></div> 
          <h3 className="text-h3">
             HandyMan
            </h3>
      </div>
      <p className="text-subtext-color text-sub">
        © {currentYear} Handyman. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer