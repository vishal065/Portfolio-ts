import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

function Projects() {
  return (
    <div className="border-b border-netural-900 pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project) => (
          <div
            key={project.title}
            className="mb-8 flex flex-wrap lg:justify-center px-1.5"
          >
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/4"
            >
              {/* {project?.image ? (
                <img
                  className="mb-6 rounded ml-1.5"
                  src={project.image}
                  width={150}
                  height={150}
                  alt={project.title}
                  loading="lazy"
                />
              ) : (
                ""
              )} */}
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="w-full max-w-xl lg:w-3/4"
            >
              <h5 className="mb-1 font-semibold px-2">{project.title}</h5>
              {project.date && (
                <p className="mb-2 px-2 text-sm text-neutral-400">
                  {project.date}
                </p>
              )}
              <div className="mb-2 text-netural-400 px-2">
                <ul className="list-disc pl-5">
                  {project.description.split("\n").map(
                    (sentence, idx) =>
                      sentence.trim() && (
                        <li className="mx-2 mb-4" key={idx}>
                          {sentence.trim()}
                        </li>
                      )
                  )}
                </ul>
              </div>
              {project.technologies.map((tech) => (
                <span
                  className="ml-3 my-3 rounded bg-neutral-900 px-2 py-[2px] text-sm font-medium text-purple-700"
                  key={tech}
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
