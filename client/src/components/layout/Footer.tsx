import EmailContact from "@/features/home/EmailContact";
import {
  siteMetadata,
  personalInfo,
  socialLinks,
  footerContent,
} from "@/content";
import visitorMap from "@/content/visitor-map.json";
import { useState } from "react";

const snapshotDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Shanghai",
}).format(new Date(visitorMap.snapshotCapturedAt));
const snapshotUrl = `/assets/visitor-map-snapshot.png?v=${encodeURIComponent(visitorMap.snapshotCapturedAt)}`;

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
                href={visitorMap.statisticsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                MapMyVisitors
              </a>
            </div>
            <a
              className="visitor-frame"
              data-live={liveMapReady}
              href={visitorMap.statisticsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open visitor map and statistics on MapMyVisitors"
            >
              <img
                src={snapshotUrl}
                alt=""
                width="400"
                height="208"
                loading="lazy"
                decoding="async"
              />
              <img
                className="visitor-live-map"
                src={visitorMap.liveImageUrl}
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
                Map snapshot ·{" "}
                <time dateTime={visitorMap.snapshotCapturedAt}>
                  {snapshotDate}
                </time>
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
