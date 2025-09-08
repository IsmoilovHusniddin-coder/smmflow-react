import site_logo from "./assets/img/site-logo.svg";

const Header = () => {
  return (
    <header className="!py-4 header">
      <div className="containers flex items-center justify-between gap-2">
        <div className="flex items-center justify-between gap-[38px]">
          <a href="/">
            <img src={site_logo} alt="" />
          </a>
          <ul className="hidden md:flex gap-[20px] items-center">
            <li className="font-normal text-[16px] leading-[24px] text-[#000000]">
              Услуги
            </li>
            <li className="font-normal text-[16px] leading-[24px] text-[#000000]">
              Преимущества
            </li>
            <li className="font-normal text-[16px] leading-[24px] text-[#000000]">
              Отзывы
            </li>
          </ul>
        </div>
        <div className="flex items-center gap-[30px]">
          <a
            className="font-normal hidden sm:flex text-[16px] leading-[24px] text-[#000000]"
            href=""
          >
            Войти
          </a>
          <button className="font-medium rounded-[6px] bg-[#1D4ED8] text-[16px] leading-[24px] text-[#FFFFFF] !py-[12px] !px-[24px]">
            Быстрый заказ
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
