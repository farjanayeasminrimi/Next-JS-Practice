import Image from "next/image";
import call from "../../../photos/call.png";

export const metadata = {
  title: "Images Page",
  description: "...",
};
const ImagesSection = () => {
  return (
    <div>
      <h1>Here's the Images:</h1>
      <Image width="200" height="100" src="/globe.svg" alt="icon"></Image>
      <Image width="200" height="100" src="/assets/logo.png" alt="logo"></Image>
      <Image width="150" height="80" loading="eager" src={call} alt="favicon"></Image>

      <Image
        width={300}
        height={200}
        src="https://images.unsplash.com/photo-1775926235479-7e5663a1da9b?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="nature image"
      ></Image>
    </div>
  );
};

export default ImagesSection;
