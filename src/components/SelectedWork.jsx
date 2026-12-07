import { motion } from "framer-motion";
import sticksDepthChart from '../assets/projects/the-sticks-depth-chart.webp';
import { selectedWork } from "../constants/selectedWork";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import SelectedWorkTile from "./SelectedWorkTile";

const SelectedWork = () => {
  return (
    <div>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>
          Case studies &amp; side projects
        </p>
        <h2 className={styles.sectionHeadText}>Selected Work</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-inkDim font-hanken text-[17px] max-w-2xl leading-[26px]"
      >
        Production systems I&apos;ve shipped professionally, alongside the
        personal builds I&apos;m proudest of.
      </motion.p>

      <article
        aria-labelledby="the-sticks-title"
        className="mt-12 grid overflow-hidden rounded-2xl border border-line bg-bgElev md:grid-cols-[3fr_2fr]"
      >
        <div className="self-center p-6 sm:p-10">
          <h3
            id="the-sticks-title"
            className="font-bricolage text-4xl leading-tight text-ink sm:text-5xl"
          >
            The Sticks
          </h3>
          <p className="mt-3 font-hanken text-lg font-semibold text-ink">
            Solo developer · Shipped on the App Store
          </p>
          <p className="mt-4 max-w-xl font-hanken text-[17px] leading-relaxed text-inkDim">
            I wanted to see who was on the field at a glance, so I built an iPhone app that puts
            all 32 NFL depth charts in formation. I took it from a web prototype to an App Store
            release, owning the product design, football data pipeline, and launch.
          </p>
          <a
            href="https://thesticks.cooper-harris.site/"
            className="mt-6 inline-flex rounded-full border border-accent px-5 py-2.5 font-hanken font-semibold text-accent transition-colors hover:bg-accent hover:text-bgDeep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            View The Sticks
          </a>
        </div>
        <div className="flex justify-center overflow-hidden border-t border-line bg-bgDeep md:border-l md:border-t-0">
          <img
            src={sticksDepthChart}
            alt="The Sticks iPhone app showing the Seattle Seahawks offense lined up on the field"
            width="600"
            height="1334"
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-[246px]"
          />
        </div>
      </article>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[18px]">
        {selectedWork.map((entry) => (
          <SelectedWorkTile
            key={entry.kind === "rallyboard" ? entry.slug : entry.title}
            entry={entry}
          />
        ))}
      </div>

      <div className="flex justify-center mt-9">
        <a
          href="https://github.com/cwharris77"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[13.5px] text-accent border border-line rounded-full px-[22px] py-[10px] hover:border-accent transition duration-[0.2s] ease-in-out"
        >
          More on GitHub →
        </a>
      </div>
    </div>
  );
};

const WrappedSelectedWork = SectionWrapper(SelectedWork, "work");
export default WrappedSelectedWork;
