const CountBox = ({ title, value }) => (
  <div>
    <dt className="text-sm text-muted-foreground">{title}</dt>
    <dd className="mt-1 text-2xl font-medium tabular-nums">{value}</dd>
  </div>
);

export default CountBox;
