"use client";

import { LineText } from "@/components/LineText";
import CTAButton from "@/components/home/CTAButton";

const Hero = ({
  locale,
  langName,
  CTALocale,
}: {
  locale: any;
  langName: string;
  CTALocale: any;
}) => {
  // 动态导入翻译
  const getTranslations = () => {
    try {
      if (langName === 'zh') {
        return require('@/locales/zh.json');
      } else {
        return require('@/locales/en.json');
      }
    } catch (error) {
      return require('@/locales/en.json');
    }
  };

  const t = getTranslations();
  return (
    <>
      {/* <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.3,
          ease: [0, 0.71, 0.2, 1],
          scale: {
            type: "tween", // tween spring
            // damping: 10, // if spring
            // stiffness: 50, // if spring
            // restDelta: 0.001, // if spring
          },
        }}
      > */}
      <section
        lang={langName}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-16 md:pt-24 text-center relative"
      >
        {/* 背景装饰元素 */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl pulse-effect"></div>
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-pink-500/30 to-yellow-500/30 rounded-full blur-2xl float-animation"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-green-500/30 to-blue-500/30 rounded-full blur-2xl float-animation" style={{ animationDelay: '2s' }}></div>
        </div>

        <h1 className="glow-text">
          {locale.title1} <LineText>{locale.title2}</LineText> {locale.title3}
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-xl tracking-tight text-slate-300 dark:text-slate-300 leading-relaxed opacity-90">
          {/* {siteConfig.description} */}
          {locale.description}
        </p>
      </section>
      {/* </motion.div> */}
      <div className="flex justify-center items-center gap-6 mt-12">
        <CTAButton locale={CTALocale} langName={langName}></CTAButton>
        <button
          onClick={() => {
            const solutionsSection = document.getElementById('solutions');
            if (solutionsSection) {
              solutionsSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="tech-card border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 h-auto border rounded-md inline-flex items-center justify-center whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          {t.LearnMoreButton.title}
        </button>
      </div>
    </>
  );
};

export default Hero;
