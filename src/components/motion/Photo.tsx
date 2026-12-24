import { useCallback, useState, type ComponentPropsWithoutRef } from "react";

type PhotoProps = ComponentPropsWithoutRef<"img">;

export function Photo({ onLoad, onError, ...props }: PhotoProps) {
  const [state, setState] = useState<"loading" | "loaded" | "cached" | "error">("loading");
  const ref = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth > 0) setState("cached");
  }, []);

  return (
    <img
      {...props}
      ref={ref}
      data-content-photo={state}
      onLoad={(event) => {
        setState((current) => current === "cached" ? current : "loaded");
        onLoad?.(event);
      }}
      onError={(event) => {
        setState("error");
        onError?.(event);
      }}
    />
  );
}
