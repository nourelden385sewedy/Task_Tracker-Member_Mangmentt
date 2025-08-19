import "../Styles/Components/Card.css";

export default function Card({ imga, slabel, num, note, bgcolor }) {
  return (
    <div className="CardFrame">
      <div className="CardHorizontal">
        <div
          className="CardIconFrame"
          style={{ backgroundColor: bgcolor }}
        >
          <img className="CardIcon" src={imga} alt="Icon" />
        </div>
        <div className="CardLabels">
          <label className="CardLabelSmall">{slabel}</label>
          <label className="CardNumberSmall">{num}</label>
          <label className="CardNoteSmall">{note}</label>
        </div>
      </div>
    </div>
  );
}
