import { bannerImgOne } from "../assets/images/index";




const Banner = () => {
  return (
    <div className="w-full h-auto relative overflow-hidden group bg-white">
      <div className="relative w-full h-full">
        {/* Static Image with Ken Burns Effect */}
        <div className="w-full h-full overflow-hidden">
          <img
            src={bannerImgOne}
            alt="Joyeux Nouvel An"
            className="w-full h-auto object-cover animate-kenBurns"
          />
        </div>

        {/* Overlay Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-0">
            <h1 className="font-scriptFont text-accent drop-shadow-lg tracking-widest text-center leading-none">
              <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[7rem]">Celebrating</span>
              <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[7rem] my-2">The Holiday</span>
              <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[9rem]">Season</span>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
