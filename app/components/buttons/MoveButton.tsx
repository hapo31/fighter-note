import { Button } from "@shadcn/components/ui/button";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function MoveButton({ children, onClick, className }: Props) {
  return (
    <Button onClick={onClick} className={className}>
      {children}
    </Button>
  );
}
