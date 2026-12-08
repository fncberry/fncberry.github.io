import { training } from "@/data/about";
import { education } from "@/data/profile";
import { TrainingUnits } from "./TrainingUnits";

function Training() {
  // 총 시간·능력단위 수는 이수 내역에서 계산 (여러 학기에 들은 같은 능력단위는 1개로 셈)
  const totalHours = training.units.reduce((sum, u) => sum + u.hours, 0);
  const unitCount = new Set(training.units.map((u) => u.code)).size;
  const stats = [
    { label: "총 이수", value: totalHours, unit: "h" },
    { label: "능력단위", value: unitCount, unit: "개" },
  ];
  return (
    <section className="learning" aria-labelledby="learning-title">
      <div className="learning-head">
        <div>
          <div className="cap-kicker">{training.kicker}</div>
          <h3 id="learning-title">{training.title}</h3>
        </div>
        <dl className="learning-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                {s.value}
                <small>{s.unit}</small>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <TrainingUnits segments={training.segments} units={training.units} />
    </section>
  );
}

function Education() {
  return (
    <div className="education">
      <h3>학력</h3>
      {education.map((e) => (
        <div className="edu" key={e.school}>
          <div>
            <strong>{e.school}</strong>
            <small>{e.detail}</small>
          </div>
          <time>{e.period}</time>
        </div>
      ))}
    </div>
  );
}

/** NCS 교육(왼쪽)과 학력(오른쪽) */
export function Learning() {
  return (
    <section id="learning" className="section" aria-labelledby="learning-section-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">04 — LEARNING</div>
            <h2 id="learning-section-title">배움</h2>
          </div>
        </div>
        <div className="learning-grid">
          <Training />
          <Education />
        </div>
      </div>
    </section>
  );
}
