import * as React from "react";
import { cn } from "@/lib/utils";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  aspectRatio?: number;
  fill?: boolean;
  priority?: boolean;
  onLoadingComplete?: () => void;
}

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      className,
      aspectRatio,
      fill,
      priority = false,
      alt,
      loading,
      decoding,
      onLoadingComplete,
      onLoad,
      onError,
      ...props
    },
    ref
  ) => {
    const [isLoading, setIsLoading] = React.useState(!priority);

    const handleLoad = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoading(false);
      onLoad?.(event);
      onLoadingComplete?.();
    };

    const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoading(false);
      onError?.(event);
    };

    const imgElement = (extraClassName?: string) => (
      <img
        ref={ref}
        className={cn(
          extraClassName,
          !priority && "transition-opacity duration-300",
          !priority && (isLoading ? "opacity-0" : "opacity-100")
        )}
        alt={alt}
        loading={loading ?? (priority ? "eager" : "lazy")}
        decoding={decoding ?? (priority ? "sync" : "async")}
        fetchPriority={priority ? "high" : props.fetchPriority}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    );

    const placeholder = !priority && isLoading && (
      <div
        className="absolute inset-0 bg-custom-light animate-pulse"
        style={
          !aspectRatio && !fill
            ? { width: props.width, height: props.height }
            : undefined
        }
      />
    );

    if (aspectRatio) {
      return (
        <div className={cn("relative overflow-hidden", className)}>
          <AspectRatio ratio={aspectRatio}>
            {imgElement("object-cover w-full h-full")}
            {placeholder}
          </AspectRatio>
        </div>
      );
    }

    if (fill) {
      return (
        <div className={cn("relative w-full h-full", className)}>
          {imgElement("absolute inset-0 object-cover w-full h-full")}
          {placeholder}
        </div>
      );
    }

    return (
      <div className={cn("relative inline-block", className)}>
        {imgElement()}
        {placeholder}
      </div>
    );
  }
);

Image.displayName = "Image";

export { Image };