export const GuaranteeBanner = () => {
  return (
    <div className="border border-border rounded-[20px] lg:rounded-[30px] p-3 lg:p-5 w-full mt-[22px] min-[375px]:mt-6">
      <div className="flex flex-col gap-2.5 lg:gap-6">
        <h3 className="w-[264px] h-[41px] min-[375px]:w-[300px] min-[375px]:h-[44px] sm:w-[354px] sm:h-[53px] font-medium text-base min-[375px]:text-lg lg:text-[28px] leading-[120%] text-accent-secondary border border-accent-secondary rounded-[30px] p-[10px_18px] lg:h-[68px] lg:w-[461px]">
          гарантия возврата 30 дней
        </h3>
        <p className="font-normal text-[13px]  min-[375px]:text-sm lg:text-2xl leading-[130%] text-text-primary">
          Мы уверены, что наш план сработает для тебя и ты увидишь видимые
          результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
          деньги в течение 30 дней с момента покупки, если ты не получишь
          видимых результатов.
        </p>
      </div>
    </div>
  );
};
