import React from "react";
import { useCopy } from "../../utils/useCopy";
import { useUI } from "../../context/UIContext";
import TimeBox from "../presentational/TimeBox";
import "../../css"; // eslint-disable-line no-unused-vars

const SIDE = 6; // columns per side; the line sits in the middle column (13 in total)

// Row-based timeline: one row per year mark, work on the left, studies on the right.
// Grid areas are generated from the data, so no per-person CSS is needed.
function RowsTimeLine({ rows, handleClick, screenSize, lang }) {
  const areas = rows
    .map((r, i) => {
      const left = r.work ? Array(SIDE).fill(`w${i}`) : Array(SIDE).fill(".");
      const right = r.studies ? Array(SIDE).fill(`s${i}`) : Array(SIDE).fill(".");
      return `"${[...left, "l", ...right].join(" ")}"`;
    })
    .join(" ");
  const rowsTemplate = `repeat(${rows.length}, var(--tl-row))`;

  return (
    <div className="timeLine__container timeLine__container--rows" style={{ gridTemplateRows: rowsTemplate, gridTemplateAreas: areas }}>
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          {r.work && (
            <div style={{ gridArea: `w${i}` }}>
              <TimeBox urlClick={handleClick} copy={r.work} screenSize={screenSize} lang={lang} />
            </div>
          )}
          {r.studies && (
            <div style={{ gridArea: `s${i}` }}>
              <TimeBox urlClick={handleClick} copy={r.studies} screenSize={screenSize} lang={lang} />
            </div>
          )}
        </React.Fragment>
      ))}
      <div className="line" />
      <div
        className="year__container"
        style={{ gridTemplateRows: rowsTemplate, gridTemplateAreas: rows.map((_, i) => `"y${i} y${i}"`).join(" ") }}
      >
        {rows.map((r, i) => (
          <div className="year__badge" key={i} style={{ gridArea: `y${i}` }}>{r.year}</div>
        ))}
      </div>
    </div>
  );
}

function TimeLineContainer() {
  const { timeLineList, timeLineRows } = useCopy();
  const { screenSize, lang } = useUI();

  function handleClick(url) {
    if (url !== "falta") {
      window.open(url, "_blank");
    }
  }

  if (timeLineRows) {
    return <RowsTimeLine rows={timeLineRows} handleClick={handleClick} screenSize={screenSize} lang={lang} />;
  }

  const timeLineJsx = timeLineList.length !== 0
    ? timeLineList.map((item, i) => (
        <div className={item.className} key={i}>
          <TimeBox urlClick={handleClick} copy={item} screenSize={screenSize} lang={lang} />
        </div>
      ))
    : [];

  return (
    <div className="timeLine__container">
      {timeLineJsx}
      <div className="line" />
      <div className="year__container">
        <div className="twentysix">2026</div>
        <div className="twentyone">2025</div>
        <div className="twenty">2021</div>
        <div className="nineteen">2019</div>
        <div className="eighteen">2018</div>
        <div className="seventeen">2017</div>
        <div className="sixteen">2016</div>
        <div className="fiveteen">2015</div>
        <div className="twelve">2012</div>
        <div className="ten">2010</div>
        <div className="eight">2008</div>
        <div className="five">2005</div>
        <div className="zero">2000</div>
      </div>
    </div>
  );
}

export default TimeLineContainer;
