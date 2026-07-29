import { Button } from "@glinui/ui";
import clsx from "clsx";
import * as React from "react";

type GlinButtonProps = React.ComponentPropsWithoutRef<typeof Button>;
type GlinVariant = GlinButtonProps["variant"];

type AppButtonProps = Omit<GlinButtonProps, "variant"> & {
  variant?: GlinVariant | "primary";
};

const AppButton = React.forwardRef<React.ElementRef<typeof Button>, AppButtonProps>(
  ({ variant = "primary", className, ...props }, ref) => {
    const isPrimary = variant === "primary";

    return (
      <Button
        ref={ref}
        {...props}
        variant={isPrimary ? "default" : variant}
        className={clsx(
          isPrimary && [
            "bg-none!",
            "border-0",
            "bg-[linear-gradient(90deg,#7C5CFF_0%,#0F77FF_100%)]!",
            "text-white!",
            "hover:bg-[linear-gradient(90deg,#6F4EFF_0%,#0A6EFF_100%)]!",
          ],
          "transition-all duration-200 ease-linear cursor-pointer hover:translate-y-0!",
          className,
        )}
      />
    );
  },
);

AppButton.displayName = "AppButton";

export default AppButton;
