import { activities, awards } from "@/data/career";
import { OrgLogo } from "./OrgLogo";
import { ContentDialog } from "./ContentDialog";
import type { Award } from "@/data/types";

/** 섹션에 바로 보이는 수상 개수. 나머지는 '수상 전체 보기'에서 */
const FEATURED_AWARDS = 4;

/** 최근 수상이 위로. 여러 해에 받은 상은 가장 최근 연도로 비교하고, 같은 해면 데이터 순서를 따름 */
const latestYear = (award: Award) => Math.max(...award.results.flatMap((r) => r.year.match(/\d{4}/g) ?? []).map(Number));
const sortedAwards = [...awards].sort((a, b) => latestYear(b) - latestYear(a));

function ActivityList() {
  return (
    <ul className="experience-list">
      {activities.map((a) => (
        <li className="experience" key={a.name}>
          <OrgLogo logo={a.logo} />
          <div className="experience-main">
            <div className="experience-head">
              <h4>{a.name}</h4>
              <span className="experience-period">{a.period}</span>
            </div>
            <p className="experience-org">{a.org}</p>
            <p className="experience-role">{a.role}</p>
            {a.note ? <p className="experience-note">{a.note}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

function AwardList({ items }: { items: Award[] }) {
  return (
    <ul className="awards awards-best">
      {items.map((award) => (
        <li className="award" key={award.title}>
          <OrgLogo logo={award.logo} />
          <h4 className="award-title">
            {award.title}
            {award.subtitle && award.subtitleStyle === "track" ? (
              <>
                <br />
                <span className="award-track">{award.subtitle}</span>
              </>
            ) : null}
            {award.subtitle && award.subtitleStyle !== "track" ? (
              <small className="award-english" lang="en">
                {award.subtitle}
              </small>
            ) : null}
            {award.honor ? <small className="award-honor">{award.honor}</small> : null}
          </h4>
          <div className="award-results">
            {award.results.map((r) => (
              <span className="award-result" key={r.year + r.prize}>
                <span className="award-year">{r.year}</span>
                <span className="award-prize">{r.prize}</span>
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function AllAwards() {
  return (
    <div className="awards-more">
      <ContentDialog
        id="awards-all"
        kicker="AWARDS"
        title="수상 전체"
        description={`총 ${awards.length}개 수상`}
        triggerClassName="project-details-trigger"
        trigger={<><span>수상 전체 보기</span><span className="project-details-count">+{awards.length - FEATURED_AWARDS}개</span><span className="project-details-arrow" aria-hidden="true">↗</span></>}
      >
        <div className="awards-dialog">
          <AwardList items={sortedAwards} />
        </div>
      </ContentDialog>
    </div>
  );
}

/** 활동(왼쪽)과 수상(오른쪽)을 한 섹션에 나란히. 좁은 화면에서는 위아래로 */
export function Career() {
  return (
    <section id="activities" className="section" aria-labelledby="career-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">02 — EXPERIENCE &amp; AWARDS</div>
            <h2 id="career-title">활동과 수상</h2>
          </div>
        </div>
        <div className="career-cols">
          <div className="career-col" aria-labelledby="activities-title">
            <h3 className="career-sub" id="activities-title">
              활동 및 경험 <small>{activities.length}</small>
            </h3>
            <ActivityList />
          </div>
          {/* 파이프라인 '기획' 단계가 #journey로 연결됨 */}
          <div className="career-col" id="journey" aria-labelledby="awards-title">
            <h3 className="career-sub" id="awards-title">
              주요 수상 <small>{awards.length}</small>
            </h3>
            <AwardList items={sortedAwards.slice(0, FEATURED_AWARDS)} />
            {awards.length > FEATURED_AWARDS ? <AllAwards /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
