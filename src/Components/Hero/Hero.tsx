import { HERO_CONTENT } from "../../constants/index";
import profilePic from "../../assets/profile-pic.jpg";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Bio } from "../../constants";
import { getExternalUrl } from "../../utils/externalUrl";
import "./Hero.css";

const linkedinUrl = getExternalUrl(
  import.meta.env.VITE_LINKEDIN,
  Bio.linkedin
);
const resumeUrl = getExternalUrl(import.meta.env.VITE_RESUME, Bio.resume);

const container = (delay: number) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

function RoleTypewriter({ roles }: { roles: string[] }) {
  const [displayedRole, setDisplayedRole] = useState("");

  useEffect(() => {
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedRole(roles[0] ?? "");
      return;
    }

    const typeNextCharacter = () => {
      const role = roles[roleIndex] ?? "";
      characterIndex += deleting ? -1 : 1;
      setDisplayedRole(role.slice(0, characterIndex));

      if (!deleting && characterIndex === role.length) {
        deleting = true;
        timeoutId = window.setTimeout(typeNextCharacter, 1000);
        return;
      }

      if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      timeoutId = window.setTimeout(typeNextCharacter, deleting ? 45 : 85);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 350);
    return () => window.clearTimeout(timeoutId);
  }, [roles]);

  return <span>{displayedRole}</span>;
}

function Hero() {
  return (
    <>
      <link rel="preload" as="image" href={profilePic} fetchPriority="high" />
      <div className="border-b border-netrual-900 pb-4 lg:mb-35 ">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/2 ">
            <div className="flex  flex-col md:items-center lg:items-start   ">
              <motion.h1
                variants={container(0.1)}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.5, delay: 1.5 }}
                className="pb-16 text-5xl text-center tracking-tight lg:mt-16 lg:text-7xl"
              >
                Hi, I am {Bio.name}
              </motion.h1>
              <motion.div
                variants={container(0.6)}
                initial="hidden"
                animate="visible"
                className="flex mb-10 self-center lg:self-auto bg-gradient-to-r from-pink-300  via-slate-500 to-purple-500 bg-clip-text text-3xl tracking-tight text-transparent whitespace-nowrap gap-2 "
              >
                I am
                <RoleTypewriter roles={Bio.roles} />
              </motion.div>

              <motion.p
                variants={container(1)}
                initial="hidden"
                animate="visible"
                className="my-2  mx-2  max-w-xl py-6 font-light leading-relaxed "
              >
                {HERO_CONTENT}
              </motion.p>
            </div>
            <div className="flex  gap-10 mb-5 justify-center lg:justify-normal ">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative px-[30px] py-[18px] ml-2 bg-[#ffffff] text-[18px] font-semibold text-[#000000] [box-shadow:0px_0px_10px_0px_rgb(255,_255,_255)] rounded-[100px] border-[none] [transition:all_0.3s_ease-in-out] cursor-pointer hover:bg-[#00000002] hover:text-[#ffffff] hover:[box-shadow:0_0_80px_#ffffff8c] "
              >
                Check linkedin
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r px-[32px] py-[20px] from-purple-600 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-full shadow-lg transform hover:scale-105 transition duration-300 ease-in-out"
              >
                Check Resume
              </a>
            </div>
          </div>
          <div
            className="w-full lg:w-1/2 lg:p-8 order-first lg:order-none rounded-none mb-0 
             max-w-[767px]:rounded-full max-w-[767px]:mb-5"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex justify-center  "
            >
              <motion.img
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                style={{
                  imageRendering: "pixelated",
                  maxWidth: "360px",
                  marginBottom: "20px",
                }}
                className="motion-img"
                src={profilePic}
                alt="Portrait of Das Vishal"
                width={612}
                height={612}
                fetchPriority="high"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
