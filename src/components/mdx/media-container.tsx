/* eslint-disable @next/next/no-img-element */

interface MediaContainerProps {
  src: string;
  alt?: string;
  type?: "image" | "video";
  className?: string;
}

export function MediaContainer({
  src,
  alt = "",
  type = "image",
  className = "",
}: MediaContainerProps) {
  return (
    <div className={`border border-rule w-full h-[300px] rounded-[10px] overflow-hidden flex items-center justify-center ${className}`}>
      {type === "image" ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center max-w-full max-h-full"
        />
      ) : (
        <video
          src={src}
          className="w-full h-full object-cover object-center max-w-full max-h-full"
          controls
        />
      )}
    </div>
  );
}

