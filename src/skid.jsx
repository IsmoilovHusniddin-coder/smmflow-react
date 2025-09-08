import site_logo from "./assets/img/site-logo.svg";

const Skid = () => {
  return (
    <div className="containers">
      <section className="skid-section !py-[50px]">
        <div className="containers skid">
          <div className="max-w-[695px] !px-[30px] !py-[28px] sm:!py-[96px] sm:!px-[100px]">
            <h1 className="font-semibold text-[36px] leading-[100%] text-[#FFFFFF]">
              Скидки до 50% в нашем телеграм-канале
            </h1>
            <p className="font-normal !mt-[18px] !mb-[35px] text-[20px] leading-[100%] text-[#FFFFFF]">
              Раздаем промокоды в Telegram каждую неделю
            </p>
            <button className="font-medium text-[16px] leading-[24px] text-[#FFFFFF] border-white rounded-[6px] !py-[12px] !px-[24px] bg-[#2C75FF]">
              Получить промокод
            </button>
          </div>
        </div>
      </section>

      <section className="!py-12 bg-white">
        <div className="max-w-[1220px] !mx-auto !px-5">
          <h2 className="text-3xl font-bold text-center !mb-10">
            Частые вопросы
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Почему цены на ваши услуги ниже, чем у конкурентов?
                </p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Какие способы оплаты вы принимаете?
                </p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Как вы гарантируете качество услуг?
                </p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">Меня не заблокируют?</p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Как я могу узнать о статусе моего заказа?
                </p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">Как я могу связаться с вами?</p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">Как быстро выполняется заказ?</p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
            <div className="border rounded-lg !p-4 cursor-pointer hover:bg-gray-50 transition">
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Что произойдет, если мои подписчики или лайки уйдут?
                </p>
                <span className="text-gray-500">▼</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-gray-50 !py-10 !mt-12">
        <div className="containers justify-between !mx-auto !px-5 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center space-x-2 !mb-4">
              <img src={site_logo} alt="SMMFLOW" className="h-6" />
            </div>
            <p className="text-gray-600 !mb-4">
              SMMFLOW — сервис, где вы сможете приобрести качественное
              продвижение в социальных сетях по выгодным ценам.
            </p>
            <div className="flex space-x-2">
              <svg
                width="46"
                height="26"
                viewBox="0 0 46 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="46" height="26" rx="4" fill="#F2F2F2" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8.06002 8.00171C8.38754 7.99975 9.3609 7.91208 9.7732 9.30359C10.0509 10.2409 10.4933 11.7763 11.1004 13.9098H11.3477C11.9987 11.6605 12.4459 10.1251 12.6894 9.30359C13.106 7.89759 14.1474 8.00173 14.564 8.00173L17.7782 8.00174V18H14.5022V12.1078H14.2826L12.4564 18H9.99169L8.16552 12.1035H7.94585V18H4.66992V8.00174L8.06002 8.00171ZM22.4823 8.00174V13.8983H22.7437L24.965 9.04959C25.3962 8.08469 26.3153 8.00174 26.3153 8.00174H29.4854V18H26.141V12.1035H25.8797L23.7019 16.9521C23.2707 17.9127 22.3081 18 22.3081 18H19.138V8.00174H22.4823ZM41.0449 12.753C40.5784 14.0749 39.1134 15.0217 37.4915 15.0217H33.9843V18H30.804V12.753H41.0449Z"
                  fill="#0F754E"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M37.6444 8.00195H30.6367C30.8035 10.2279 32.7204 12.1335 34.7049 12.1335H41.2654C41.644 10.2834 40.3407 8.00195 37.6444 8.00195Z"
                  fill="url(#paint0_linear_4006_1072)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_4006_1072"
                    x1="41.3297"
                    y1="10.6009"
                    x2="30.6367"
                    y2="10.6009"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#1F5CD7" />
                    <stop offset="1" stop-color="#02AEFF" />
                  </linearGradient>
                </defs>
              </svg>

              <svg
                width="46"
                height="26"
                viewBox="0 0 46 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="46" height="26" rx="4" fill="#F2F2F2" />
                <g clip-path="url(#clip0_4006_1078)">
                  <path
                    d="M20.528 18.8268H17.5244L19.4031 7.21045H22.4065L20.528 18.8268Z"
                    fill="#00579F"
                  />
                  <path
                    d="M31.4168 7.49455C30.8243 7.25951 29.8846 7 28.7228 7C25.7566 7 23.6678 8.58171 23.655 10.8431C23.6304 12.5115 25.1505 13.4382 26.2874 13.9945C27.4495 14.563 27.8445 14.934 27.8445 15.4407C27.8327 16.2189 26.9055 16.5777 26.0407 16.5777C24.8416 16.5777 24.199 16.3927 23.2226 15.9598L22.8271 15.7742L22.4067 18.3818C23.1112 18.7027 24.4091 18.9875 25.7566 19C28.9082 19 30.96 17.4428 30.9843 15.0329C30.9963 13.7105 30.1936 12.6973 28.4631 11.8693C27.4125 11.3378 26.7692 10.9794 26.7692 10.4356C26.7815 9.9412 27.3133 9.43482 28.4992 9.43482C29.4757 9.41002 30.1931 9.64473 30.7366 9.87961L31.0083 10.003L31.4168 7.49455Z"
                    fill="#00579F"
                  />
                  <path
                    d="M35.4088 14.7115C35.6562 14.0442 36.608 11.4614 36.608 11.4614C36.5955 11.4862 36.8548 10.7817 37.0032 10.3492L37.2131 11.3502C37.2131 11.3502 37.7819 14.1307 37.9054 14.7115C37.436 14.7115 36.0021 14.7115 35.4088 14.7115ZM39.1164 7.21045H36.7931C36.0766 7.21045 35.5323 7.42036 35.2232 8.17426L30.7617 18.8266H33.9133C33.9133 18.8266 34.4322 17.3929 34.5437 17.0841C34.8895 17.0841 37.9553 17.0841 38.4001 17.0841C38.4863 17.4919 38.7585 18.8266 38.7585 18.8266H41.5395L39.1164 7.21045Z"
                    fill="#00579F"
                  />
                  <path
                    d="M15.0158 7.21045L12.0742 15.1317L11.7528 13.5252C11.209 11.6714 9.50341 9.65743 7.6001 8.656L10.2944 18.8144H13.4707L18.1918 7.21045H15.0158Z"
                    fill="#00579F"
                  />
                  <path
                    d="M9.3429 7.21045H4.51038L4.46094 7.44516C8.23061 8.40914 10.7272 10.7328 11.7529 13.5256L10.7024 8.18691C10.5294 7.445 9.99792 7.23492 9.3429 7.21045Z"
                    fill="#FAA61A"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_4006_1078">
                    <rect
                      width="37.0784"
                      height="12"
                      fill="white"
                      transform="translate(4.46094 7)"
                    />
                  </clipPath>
                </defs>
              </svg>
              <svg
                width="46"
                height="26"
                viewBox="0 0 46 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="46" height="26" rx="4" fill="#F2F2F2" />
                <path
                  d="M26.9265 5.92529H19.0508V20.0748H26.9265V5.92529Z"
                  fill="#FF5A00"
                />
                <path
                  d="M19.5749 13C19.5749 10.1252 20.9264 7.57379 23.0002 5.92524C21.474 4.72524 19.5487 4 17.4487 4C12.474 4 8.44873 8.02524 8.44873 13C8.44873 17.9748 12.474 22 17.4487 22C19.5487 22 21.474 21.2748 23.0002 20.0748C20.9235 18.4495 19.5749 15.8748 19.5749 13Z"
                  fill="#EB001B"
                />
                <path
                  d="M37.5515 13C37.5515 17.9748 33.5262 22 28.5515 22C26.4515 22 24.5262 21.2748 23 20.0748C25.1 18.4233 26.4252 15.8748 26.4252 13C26.4252 10.1252 25.0738 7.57379 23 5.92524C24.5233 4.72524 26.4485 4 28.5485 4C33.5262 4 37.5515 8.05146 37.5515 13Z"
                  fill="#F79E1B"
                />
              </svg>

              <svg
                width="46"
                height="26"
                viewBox="0 0 46 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="46" height="26" rx="4" fill="#F2F2F2" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.7857 18.4972C14.0316 18.4972 15.3833 18.9236 16.8799 20.2468C17.0298 20.3792 17.2294 20.2146 17.0983 20.0499C15.628 18.1969 14.268 17.8442 12.9117 17.5461C11.2523 17.181 10.3992 16.2492 9.80449 15.2263C9.68629 15.023 9.63294 15.0589 9.62236 15.3206C9.60902 15.6402 9.63156 16.0638 9.70331 16.4805C9.63616 16.4833 9.56901 16.4828 9.50094 16.4828C7.12777 16.4828 5.20347 14.5622 5.20347 12.1931C5.20347 9.82457 7.12777 7.90441 9.5014 7.90441C11.8746 7.90441 13.7989 9.82457 13.7989 12.1931C13.7989 12.3619 13.7906 12.5289 13.7713 12.6922C13.4576 12.6356 12.8399 12.6291 12.4067 12.6664C12.2439 12.6807 12.2669 12.7565 12.3901 12.7786C13.8108 13.0348 14.7863 13.9137 15.0098 15.5082C15.0144 15.545 15.0632 15.5556 15.082 15.5239C15.6861 14.518 16.0043 13.3664 16.0023 12.1931C16.0023 8.61038 13.0915 5.70508 9.5014 5.70508C5.91082 5.70508 3 8.60992 3 12.1931C3 15.7768 5.91082 18.6821 9.5014 18.6821C10.4534 18.6821 11.399 18.4972 12.7857 18.4972ZM13.2695 16.1415C13.5588 16.3853 13.6466 16.6755 13.494 16.8802C13.4089 16.9924 13.2709 17.0545 13.1053 17.0545C12.9438 17.0545 12.7874 16.9979 12.6633 16.8944C12.4003 16.6649 12.323 16.2933 12.4945 16.0822C12.5617 15.9994 12.6707 15.9539 12.8013 15.9539C12.96 15.9539 13.1265 16.0206 13.2695 16.1415ZM14.6042 15.5216C14.6465 15.8058 14.5568 15.9235 14.4662 15.9235C14.3673 15.9235 14.2436 15.8086 14.0978 15.5809C13.9534 15.3565 13.9005 15.0989 13.9723 14.9688C14.0192 14.8827 14.1181 14.845 14.2427 14.8924C14.4842 14.983 14.5784 15.3519 14.6042 15.5216ZM23.6158 14.036L22.8662 13.136C22.8486 13.1148 22.8374 13.089 22.834 13.0616C22.8305 13.0343 22.835 13.0065 22.8467 12.9816C22.8585 12.9567 22.8772 12.9356 22.9005 12.921C22.9238 12.9063 22.9508 12.8985 22.9784 12.8987H24.5462C24.6208 12.677 24.6631 12.4401 24.6631 12.1936C24.6631 11.0668 23.8223 10.095 22.6689 10.095C21.5154 10.095 20.6747 11.0668 20.6747 12.1936C20.6747 13.3204 21.5154 14.2789 22.6689 14.2789C23.0184 14.2789 23.338 14.1901 23.6158 14.036ZM27.0073 15.5561C27.0887 15.6462 27.022 15.7906 26.8992 15.7906H25.1883C25.1539 15.7907 25.1199 15.7831 25.0888 15.7686C25.0576 15.7541 25.03 15.7328 25.008 15.7065L24.7183 15.3583C24.1081 15.754 23.3962 15.9643 22.6689 15.9636C20.5859 15.9636 18.8916 14.2724 18.8916 12.1936C18.8916 10.1148 20.5859 8.42365 22.6689 8.42365C24.7518 8.42365 26.4462 10.1148 26.4462 12.1936C26.4462 12.9433 26.2254 13.6414 25.846 14.2292L27.0073 15.5561ZM42.8142 8.59796H41.4174C41.3683 8.59808 41.3212 8.61765 41.2865 8.65238C41.2518 8.68712 41.2322 8.73419 41.2321 8.78331V15.6053C41.2321 15.7078 41.3149 15.7906 41.4174 15.7906H42.8142C42.9168 15.7906 43 15.7078 43 15.6053V8.78285C43 8.73357 42.9804 8.68631 42.9456 8.65147C42.9107 8.61662 42.8635 8.59796 42.8142 8.59796ZM40.464 8.59796H38.9021C38.8625 8.59781 38.8238 8.61037 38.7917 8.63379C38.7597 8.65721 38.736 8.69026 38.7241 8.72812L37.4879 12.7598L36.1288 8.72352C36.1164 8.6867 36.0927 8.65472 36.0611 8.63211C36.0295 8.60949 35.9915 8.59739 35.9527 8.5975H34.8627C34.8237 8.59736 34.7857 8.60945 34.7541 8.63206C34.7224 8.65467 34.6986 8.68666 34.6861 8.72352L33.3275 12.7598L32.0912 8.72812C32.0794 8.69018 32.0557 8.65702 32.0237 8.63351C31.9917 8.61 31.9529 8.59738 31.9132 8.5975H30.3509C30.3215 8.59755 30.2926 8.60454 30.2665 8.61788C30.2403 8.63123 30.2177 8.65057 30.2005 8.67431C30.1832 8.69783 30.1719 8.72515 30.1674 8.75396C30.1629 8.78277 30.1654 8.81224 30.1747 8.83988L32.4697 15.6655C32.495 15.741 32.5663 15.7915 32.6459 15.7915H33.8858C33.9658 15.7915 34.0367 15.741 34.062 15.666L35.4077 11.678L36.7529 15.6655C36.7782 15.741 36.8495 15.7915 36.9291 15.7915H38.1695C38.2495 15.7915 38.3203 15.741 38.3456 15.6655L40.6406 8.83988C40.6499 8.81226 40.6524 8.78283 40.648 8.75403C40.6436 8.72523 40.6324 8.6979 40.6153 8.67431C40.598 8.65053 40.5753 8.63118 40.5491 8.61783C40.5229 8.60448 40.4934 8.59798 40.464 8.59796ZM29.5833 8.78331V15.6053C29.5833 15.7078 29.5005 15.7906 29.3975 15.7906H28.0012C27.952 15.7906 27.9048 15.7711 27.8699 15.7364C27.8351 15.7016 27.8155 15.6545 27.8153 15.6053V8.78285C27.8153 8.68029 27.8981 8.59704 28.0012 8.59704H29.3975C29.5 8.59704 29.5833 8.68029 29.5833 8.78331Z"
                  fill="#FF8C00"
                />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 grid-row-2 sm:grid-row-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <a href="#" className="text-gray-700 hover:underline">
                Каталог услуг
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Преимущества
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Отзывы
              </a>
            </div>
            <div className="space-y-2">
              <a href="#" className="text-gray-700 hover:underline">
                Политика конфиденциальности
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Публичная оферта
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Пользовательское соглашение
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Правила сервиса
              </a>
              <br />
              <a href="#" className="text-gray-700 hover:underline">
                Контакты
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-medium">Нужна помощь?</p>
            <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition">
              Онлайн-чат
            </button>
            <p className="text-gray-700">support@smmflow.net</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Skid;
