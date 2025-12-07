import { Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTextSize } from "./TextSizeProvider";

const sizeLabels = {
  small: "작게",
  medium: "보통",
  large: "크게",
} as const;

export function TextSizeToggle() {
  const { textSize, setTextSize } = useTextSize();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          data-testid="button-text-size-toggle"
        >
          <Type className="w-4 h-4" />
          <span className="sr-only">글자 크기 변경</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => setTextSize("small")}
          className={textSize === "small" ? "bg-accent" : ""}
          data-testid="menu-item-text-small"
        >
          <span className="text-xs mr-2">가</span>
          {sizeLabels.small}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTextSize("medium")}
          className={textSize === "medium" ? "bg-accent" : ""}
          data-testid="menu-item-text-medium"
        >
          <span className="text-sm mr-2">가</span>
          {sizeLabels.medium}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTextSize("large")}
          className={textSize === "large" ? "bg-accent" : ""}
          data-testid="menu-item-text-large"
        >
          <span className="text-lg mr-2">가</span>
          {sizeLabels.large}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
