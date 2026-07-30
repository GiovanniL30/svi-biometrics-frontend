import { Input } from "@glinui/ui";
import clsx from "clsx";
import * as React from "react";

type GlassInputProps = React.ComponentPropsWithoutRef<typeof Input>;

const GlassInput = React.forwardRef<React.ComponentRef<typeof Input>, GlassInputProps>(
  ({ className, style, variant = "outline", ...props }, ref) => {
    return (
      <Input
        ref={ref}
        variant={variant}
        className={clsx("glass-input bg-none text-white placeholder:text-white/70!", className)}
        style={{
          color: "#fff",
          WebkitTextFillColor: "#fff",
          backgroundColor: "rgb(0 0 0 / 0.1)",
          ...style,
        }}
        {...props}
      />
    );
  },
);

GlassInput.displayName = "GlassInput";

export default GlassInput;
