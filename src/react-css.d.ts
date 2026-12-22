import "react";

// Lets components pass CSS variables inline: style={{ "--d": "120ms" }}
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
