type Props = {
    label: string;
    value: string;
    subtext?: string;
  };
  
  export default function StatCard({ label, value, subtext }: Props) {
    return (
      <div className="card">
        <div className="cardLabel">{label}</div>
        <div className="cardValue">{value}</div>
        {subtext ? <div className="cardSub">{subtext}</div> : null}
      </div>
    );
  }
  