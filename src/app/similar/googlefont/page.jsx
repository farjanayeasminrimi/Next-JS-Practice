import { Geist, Poppins, Roboto } from "next/font/google";
const geist = Geist({
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: "400",
  subsets: ["latin"],
});

const roboto = Roboto({
  subsets: ["latin"],
});
const GoogleFontUse = () => {
  return (
    <div>
      <div className={geist.className}>I am Google Font</div>
      <h1 className={`text-2xl ${poppins.className}`}>Poppins used here</h1>
      <p className={roboto.className}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel itaque possimus, animi
        assumenda temporibus harum incidunt, architecto laudantium, ab est a perferendis quia qui
        similique ex. Totam sit nulla sunt.
      </p>
    </div>
  );
};

export default GoogleFontUse;
