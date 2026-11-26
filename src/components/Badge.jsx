
function Badge({ title, color }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: "white",
        padding: "6px 14px",
        borderRadius: "20px",
        fontSize: "13px",
        margin: "5px",
        display: "inline-block"
      }}
    >
      {title}
    </span>
  );
}

export default Badge;
