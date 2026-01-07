import { LineChart, Line, XAxis, YAxis } from "recharts";

export default function TimelineChart({ data }) {
  return (
    <LineChart width={500} height={200} data={data}>
      <XAxis dataKey="time" />
      <YAxis domain={[0, 1]} />
      <Line dataKey="attention" />
    </LineChart>
  );
}
