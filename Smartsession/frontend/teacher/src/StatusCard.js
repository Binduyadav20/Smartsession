export default function StatusCard({ status }) {
  const colors = {
    focused: "green",
    confused: "orange",
    alert: "red"
  };

  return (
    <div style={{ padding: 20, background: colors[status], color: "white" }}>
      <h2>
        {status === "focused" && "Student is Focused"}
        {status === "confused" && "Student is Confused"}
        {status === "alert" && "Proctor Alert"}
      </h2>
    </div>
  );
}
