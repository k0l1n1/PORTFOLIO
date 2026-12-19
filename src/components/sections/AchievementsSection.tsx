import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievement } from "@/config/content";

export function AchievementsSection() {
  return (
    <section className="section" id="achievements">
      <div className="wrap">
        <Reveal>
          <SectionHeader id="achievements" />
        </Reveal>

        <Reveal>
          <div className="achievement" data-rank={achievement.rank}>
            <div className="achievement-label">
              <span>{achievement.eyebrow[0]}</span>
              <span>{achievement.eyebrow[1]}</span>
            </div>

            <div className="achievement-stat">
              <span className="stat-big">
                {achievement.rank}
                <span className="stat-sup">{achievement.rankSuffix}</span>
              </span>
              <span className="stat-divider" aria-hidden="true" />
              <span className="stat-side">
                {achievement.rankLabel}
                <small>{achievement.rankDetail}</small>
              </span>
            </div>

            <div className="achievement-meta">
              {achievement.meta.map((item) => (
                <div key={item.key}>
                  <span className="meta-key">{item.key}</span>
                  <span className="meta-val">
                    {item.link ? <a href={item.link.href}>{item.link.label}</a> : item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
