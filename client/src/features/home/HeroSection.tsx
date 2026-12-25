import { personalInfo, images } from "@/content";
import { ArrowDown } from "lucide-react";
import { Fragment, type CSSProperties } from "react";

const quoteWords = personalInfo.heroQuote.split(" ");

export default function HeroSection() {
  let wordDelay = 0;

  return (
    <section className="scenic-hero" aria-label="A personal motto">
      <img
        className="scenic-hero-image"
        src={images.heroBackground}
        width="5548"
        height="2065"
        alt="A mountain valley with forested slopes and snow-covered peaks"
        fetchPriority="high"
      />
      <div className="scenic-hero-shade" aria-hidden="true" />
      <blockquote className="scenic-hero-quote">
        <p>
          <span className="sr-only select-none">{personalInfo.heroQuote}</span>
          <span aria-hidden="true">
            {quoteWords.map((word, index) => {
              const duration = word.length * 22;
              const timing = {
                "--hero-word-delay": `${wordDelay}ms`,
                "--hero-word-duration": `${duration}ms`,
                "--hero-word-length": word.length,
              } as CSSProperties;
              wordDelay += duration + (word.endsWith(",") ? 108 : 38);

              return (
                <Fragment key={index}>
                  {index > 0 && " "}
                  <span className="scenic-hero-word" style={timing}>
                    {word}
                  </span>
                </Fragment>
              );
            })}
          </span>
        </p>
        <cite>{personalInfo.heroAttribution}</cite>
      </blockquote>
      <a className="hero-scroll-link" href="#profile">
        <span>Scroll to explore</span>
        <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>
  );
}
