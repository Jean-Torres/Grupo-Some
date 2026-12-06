import React from "react";
import { Users } from "lucide-react";
import { COMMUNITY_INVITATION_CONTENT } from "../../data/aboutData";
import "./CommunitySection.css";

const CommunitySection = () => {
  const { eyebrow, title, paragraphs, imageUrl, imageAlt, imageCaption } =
    COMMUNITY_INVITATION_CONTENT;

  return (
    <section
      className="about-section community-section"
      aria-labelledby="community-heading"
    >
      <div className="about-container community-grid">
        <div className="community-image-card">
          <img src={imageUrl} alt={imageAlt} loading="lazy" />
          <div className="community-image-caption">
            <Users size={15} />
            <span>{imageCaption}</span>
          </div>
        </div>

        <div className="community-content">
          <span className="about-eyebrow">{eyebrow}</span>
          <h2 id="community-heading">{title}</h2>
          <div className="community-paragraphs">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
