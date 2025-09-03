import Logo from "./logo/Logo";
import Navigation from "./navigation/Navigation";

function Hero() {
  return (
    <div
      className="w-full h-screen relative xl:overflow-hidden bg-no-repeat filter bg-cover xl:bg-[length:110%] xl:bg-position-[left_35%] bg-position-[center_left_30%]"
      style={{
        backgroundImage: "url('/hero_image.png')",
      }}
    >
      <Navigation />
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative h-full flex items-center">
        <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full">
          <div className="max-w-full lg:max-w-1/2 xl:max-w-2xl">
            <h1
              className="text-white leading-tight mb-4 sm:mb-6
                         text-2xl sm:text-3xl md:text-4xl xl:text-6xl
                         tracking-wide md:tracking-wider lg:tracking-[2px] xl:tracking-[4px]"
            >
              Pawsitively Perfect: Where Every Pet&rsquo;s Dream Comes True!
            </h1>

            <p
              className="text-white/90 mb-6 sm:mb-8 leading-relaxed
                        text-sm sm:text-base md:text-lg lg:text-lg
                        max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-2xl opacity-80"
            >
              Welcome to Paws n&rsquo; Play, the ultimate destination for pet
              lovers! Explore a world of tail-wagging joy and furry
              companionship with our wide range of products and services. From
              pampering essentials to playful toys, we&rsquo;re here to make
              every moment with your pet pawsitively perfect!
            </p>

            <button className="bg-transparent border-white border-2 text-white px-6 py-2 rounded-full font-bold hover:bg-gray-700 transition-colors tracking-[0.5px] flex gap-4 items-center">
              Shop Now{" "}
              <span>
                <Logo />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
