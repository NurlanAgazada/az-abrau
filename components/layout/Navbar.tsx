import Image from "next/image"
import Link from "next/link"
import { CiSearch } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { TfiWorld } from "react-icons/tfi";

const Navbar = () => {
  return (
    <div className="bg-[#030303] sticky top-0 p-4">
<div className="flex items-center justify-between max-w-425 mx-auto">
   <Link href={"/"} className="cursor-default">
    <Image
src={"/logo.png"}
width={70}
height={70}
alt=""
/>
   </Link>

<div className="text-white font-arno flex items-center  gap-10">
<Link className="cursor-" href={"/"}>HAQQIMIZDA</Link>
<Link className="cursor-" href={"/mehsullar"}>MƏHSULLAR</Link>
<Link className="cursor-" href={"/"}>SATIŞ MƏNTƏQƏLƏRİ</Link>
<Link className="cursor-" href={"/"}>XƏBƏRLƏR</Link>
<Link className="cursor-" href={"/"}>ƏLAQƏ</Link>
</div>
<CiSearch className="text-white text-2xl font-bold" />
<div className="text-white gap-6 text-2xl font-bold flex items-center">
    <FaFacebookF/>
<FaInstagram/>
<TfiWorld/>
</div>
</div>
    </div>
  )
}

export default Navbar