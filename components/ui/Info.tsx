import Image from "next/image";
import Button from "../shared/Button";

const Info = () => {
  return (
    <div className="flex items-center  max-w-425 mt-20 mx-auto justify-between">
     <div className="w-[50%]  flex flex-col items-center gap-6 ">
       <h2 className="text-[#974D24] font-arno text-5xl">Haqqımızda</h2>
      <p className="font-arno text-2xl">Lorem Ipsum is simply </p>
      <p className="text-center w-[50%]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum hasLorem Ipsum is simply dummy text of the
        printing and typesetting industry. Lorem Ipsum hasLorem Ipsum is simply
        dummy text of the printing and typesetting industry. Lorem Ipsum is
        simply dummy text of the printing and typesetting industry. Lorem Ipsum
        hasLorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum is simply dummy text of the printing and
        typesetting industry. Lorem Ipsum hasLorem Ipsum is simply dummy text of
        the printing and typesetting industry.
      </p>
      <Button  />
     </div>

     <div className="w-[30%] h-[30%]">
      <Image
      src={"/Frame 2.png"}
      width={100}
      height={100}
      quality={100}
      unoptimized
      alt=""
      className="w-full h-full"
      />
     </div>
    </div>
  );
};

export default Info;
