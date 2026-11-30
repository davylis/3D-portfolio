
import kosmo from "../assets/kosmo.webp";
import { styles } from "../styles";
import SectionWrapper from "../hoc/SectionWrapper";

const Hero = () => {
  const heroimg = kosmo;

  return (
    <section className="flex items-start overflow-hidden pb-0">
      <div className="w-full px-6 lg:px-12 pt-[70px]">
        <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-8 w-full">

          {/* Left side text */}
          <div className="mt-10 lg:mt-0 w-full lg:w-[40%] shrink-0 translate-y-0 lg:-translate-y-10">
            <h1 className={`${styles.sectionHeadText} text-center mt-10 lg:mt-35 mb-12`}>
              What motivates me is developing my skills to the next level and{" "}
              <span className={`${styles.sectionHeadText} gradient`}>
                reaching for the stars
              </span>
              {" "}in the world of technology
            </h1>

            <p className="mt-[150px] text-center text-white text-[24px]">
              I'm a 27-year-old web developer on an exciting journey.
            </p>

            <p className="mt-[50px] w-full max-w-7xl mx-auto text-center text-white text-[24px]">
              Designing and developing modern web applications that are clean,
              scalable, and impactful.
            </p>
          </div>

          {/* Right side image */}
          <div className="flex-1 flex justify-center lg:justify-end translate-x-0 lg:translate-x-35">
            <img
              src={heroimg}
              alt="Hero img"
             className="w-full max-w-[500px] md:max-w-[650px] lg:max-w-none lg:w-[60vw] h-auto object-contain [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_95%)]"
              fetchPriority="high"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default SectionWrapper(Hero, "hero");
