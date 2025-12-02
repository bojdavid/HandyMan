import { Loader } from "lucide-react"
const LoaderR = () => {
  return (
    <section className="flex items-center justify-center py-10 ">
        <Loader  className=" animate-spin" size={40}/>
    </section>
  )
}

export default LoaderR