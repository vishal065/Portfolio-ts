import aboutImg from "../assets/about.png";
import { ABOUT_TEXT, ABOUT_TEXT_2, ABOUT_TEXT_3 } from "../constants/index";
import { motion } from "framer-motion";

function About() {
  return (
    <div className=" border-b border-neutral-500 pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.6 }}
        className="my-20 text-center text-4xl"
      >
        About <span className=" text-neutral-400">me</span>
      </motion.h2>
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.7 }}
          className="flex w-full items-center justify-center lg:px-8"
        >
          <div className="flex w-full items-center justify-center lg:h-full">
            <img
              className="h-auto w-full max-w-lg rounded-2xl p-2 object-contain lg:max-h-full lg:max-w-full"
              src={aboutImg}
              alt="Illustration of a developer working at a laptop"
              width={1830}
              height={1920}
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.7 }}
          className="w-full"
        >
          <div className="flex justify-center px-2 leading-relaxed tracking-wider lg:justify-start">
            <div>
              <p className=" max-w-xl py-1">{ABOUT_TEXT}</p>
              <p className=" max-w-xl py-1">{ABOUT_TEXT_2}</p>
              <p className="my-2 max-w-xl py-6">{ABOUT_TEXT_3}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
