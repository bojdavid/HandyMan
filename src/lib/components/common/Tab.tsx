import { useLocation, useNavigate } from "react-router-dom"


const Tab = () => {
const location = useLocation()
const navigate = useNavigate()
console.log(location.pathname)
  return (
        <header className="text-subtext-color text-b2 flex gap-[14px] md:gap-[24px] mb-[24px] md:mb-[50px]">
            <button  onClick={() => navigate("/my-account")}  className={`py-[14px] md:py-[24.5px] px-[26.5px] md:px-[44px]  ${location.pathname=="/my-account"?"text-primary border-b-2 border-primary":""} `}>My Account</button>
            <button onClick={() => navigate("/my-artisan-profiles")} className={`py-[14px] md:py-[24.5px] px-[26.5px] md:px-[44px] ${location.pathname=="/my-artisan-profiles"?"text-primary border-b-2 border-primary":""} `}>My Artisan Profiles</button>
        </header>
  )
}

export default Tab