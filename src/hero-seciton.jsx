import heroImg from "./assets/img/hero-img.png";

const Hero = () => {
  return (
    <section className="hero-section !py-[50px]">
      <div className="containers flex flex-col lg:flex-row items-center">
        <div className="max-w-[700px] flex flex-col justify-center lg:justify-start">
          <h1 className="sm:text-[46px] text-[35px] text-[#000000] font-bold leading-[100%]">
            Продвижение во всех соцсетях за пару кликов
          </h1>
          <p className="text-[20px] leading-[120%] text-[#000000] !pt-[25px] !pb-[35px] font-normal">
            Получайте подписчиков, лайки, репосты, просмотры, прослушивания и
            любую другую активность на свои профили в социальных сетях по самым
            низким ценами на рынке и в самые быстрые сроки!
          </p>
          <button className="font-medium w-auto lg:w-[240px] rounded-[6px] bg-[#1D4ED8] text-[16px] leading-[24px] text-[#FFFFFF] !py-[16px] !px-[18px] sm:!py-[10px] sm:!px-[24px]">
            Начать продвижение
          </button>
        </div>
        <img src={heroImg} alt="" />
      </div>
    </section>
  );
};

export default Hero;
