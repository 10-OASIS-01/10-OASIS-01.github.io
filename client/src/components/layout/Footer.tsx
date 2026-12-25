import EmailContact from "@/features/home/EmailContact";
import {
  siteMetadata,
  personalInfo,
  socialLinks,
  footerContent,
} from "@/content";
import { useState } from "react";

const visitorStatsUrl = "https://mapmyvisitors.com/web/1c2mr";
const liveVisitorMapUrl =
  "https://mapmyvisitors.com/map.png?d=OsdhPxdEczfiTFHwqskcKzqDSwDY6eYWewwj-JzD56E&cl=c1cbd0&w=400&t=tt&co=f2f3f1&ct=465760";

export default function Footer() {
  const [liveMapReady, setLiveMapReady] = useState(false);
  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="footer-top">
          <div className="footer-intro">
            <a className="footer-name" href="/">
              {personalInfo.name}
              <span>{personalInfo.chineseName}</span>
            </a>
            <p className="footer-location">
              {personalInfo.pronouns} · {personalInfo.location}
            </p>
            <div className="footer-social" aria-label="Contact links">
              <EmailContact className="footer-email" textLabel />
              <a
                href={socialLinks.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Scholar
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href={socialLinks.x} target="_blank" rel="noopener noreferrer">
                X
              </a>
            </div>
            <div className="footer-fork">
              <p>{footerContent.forkInvitation}</p>
              <a
                className="text-link"
                href={footerContent.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footerContent.repositoryLabel}
              </a>
            </div>
          </div>
          <section className="visitor-section" aria-labelledby="visitor-title">
            <div className="visitor-heading">
              <p id="visitor-title">Visitors</p>
              <a
                href={visitorStatsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                MapMyVisitors
              </a>
            </div>
            <a
              className="visitor-frame"
              data-live={liveMapReady}
              href={visitorStatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open visitor map and statistics on MapMyVisitors"
            >
              <img
                src="/assets/visitor-map-snapshot.png"
                alt=""
                width="400"
                height="208"
                loading="lazy"
                decoding="async"
              />
              <img
                className="visitor-live-map"
                src={liveVisitorMapUrl}
                alt=""
                width="400"
                height="208"
                fetchPriority="low"
                decoding="async"
                onLoad={(event) =>
                  setLiveMapReady(event.currentTarget.naturalWidth > 1)
                }
              />
            </a>
            {!liveMapReady && (
              <p className="visitor-caption">
                Map snapshot · <time dateTime="2026-12-25">Dec 25, 2026</time>
              </p>
            )}
          </section>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <p className="footer-updated">Updated {siteMetadata.lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
