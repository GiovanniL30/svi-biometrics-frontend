import { Select } from "@glinui/ui";
import clsx from "clsx";
import * as React from "react";

type GlassSelectProps = React.ComponentPropsWithoutRef<typeof Select>;

const GlassSelect = React.forwardRef<HTMLSelectElement, GlassSelectProps>(
  ({ className, style, variant = "outline", ...props }, ref) => (
    <Select
      ref={ref}
      variant={variant}
      className={clsx("glass-select w-full border-white/70! text-white!", className)}
      style={{
        colorScheme: "dark",
        backgroundColor: "rgb(0 0 0 / 0.2)",
        ...style,
      }}
      {...props}
    />
  ),
);

GlassSelect.displayName = "GlassSelect";

export default GlassSelect;
