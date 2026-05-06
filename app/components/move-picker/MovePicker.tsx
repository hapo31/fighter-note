import { Button } from "@shadcn/components/ui/button";
import type Move from "@src/model/move";

interface Props {
  moves: Move[];
}

export default function MovePicker({ moves }: Props) {
  return (
    <div className="flex gap-3">
      {moves.map((move) => (
        <Button
          key={move.label}
          className="flex flex-col items-center gap-1 rounded-md border bg-background p-3"
          style={{ backgroundColor: move.color }}
        >
          <div className="text-sm font-medium">{move.label}</div>
        </Button>
      ))}
    </div>
  );
}
