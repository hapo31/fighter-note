import MovePicker from "@app/components/move-picker/MovePicker";

export default function Home() {
  return (
    <div>
      <MovePicker
        moves={[
          { label: "Move 1", color: "#FF0000" },
          { label: "Move 2", color: "#00FF00" },
          { label: "Move 3", color: "#0000FF" },
        ]}
      />
    </div>
  );
}
