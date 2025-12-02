import Nav from "../Nav"
import Footer from "../Footer"
import { Outlet } from "react-router-dom"

const Layout1 = () => {
  return (
    <main  className=" mx-[18px] md:mx-[70px]">
    <Nav />
        <section>
            <Outlet />
        </section>
    <Footer />
    </main>
  )
}

export default Layout1