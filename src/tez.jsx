import insta from "./assets/img/insta.svg";
import facebook from "./assets/img/facebook.svg";
import rutu from "./assets/img/rutu.svg";
import tg from "./assets/img/tg.svg";
import tiktok from "./assets/img/tiktok.svg";
import tvitter from "./assets/img/tvitter.svg";
import twitch from "./assets/img/twitch.svg";
import wk from "./assets/img/wk.svg";
import youtube from "./assets/img/youtube.svg";
import tez1 from "./assets/img/tez1.svg";
import tez2 from "./assets/img/tez2.svg";
import tez3 from "./assets/img/tez3.svg";
import tez4 from "./assets/img/tez4.svg";
import tez5 from "./assets/img/tez5.svg";
import tez6 from "./assets/img/tez6.svg";
import tez7 from "./assets/img/tez7.svg";
import tez8 from "./assets/img/tez8.svg";
import tez9 from "./assets/img/tez9.svg";

const Tez = () => {
  return (
    <section className="bg-[#0058FF] !pt-[40px] !pb-[60px]">
      <div className="containers">
        <h2 className="text-[36px] text-center text-[#FFFFFF] font-bold">
          Быстрый заказ
        </h2>
        <div className="slider bg-[#ffffff] items-center justify-between !py-[12px] !pl-[13px] gap-2 rounded-[10px] !pr-[28px] flex ">
          <img src={insta} alt="" />
          <img src={wk} alt="" />
          <img src={tiktok} alt="" />
          <img src={tg} alt="" />
          <img src={youtube} alt="" />
          <img src={facebook} alt="" />
          <img src={tvitter} alt="" />
          <img src={twitch} alt="" />
          <img src={rutu} alt="" />
        </div>
        <div className="!mt-[20px] flex items-center flex-wrap gap-5">
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez1} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Подписчики
            </p>
          </div>
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez2} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Лайки
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez3} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Просмотры
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez4} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Комментарии
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez5} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Просмотры
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez6} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Зрители в прямой эфир
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez7} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Статистика
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez8} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              IGTV
            </p>
          </div>{" "}
          <div className="w-[220px] text-center    !p-[50px] rounded-[8px] bg-[#ffffff]">
            <img className="w-[30px] h-[40px] !mx-auto" src={tez9} alt="" />
            <p className="font-medium !mt-[12px] leading-[16px] text-[#000000] text-[20px]">
              Reels
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tez;
