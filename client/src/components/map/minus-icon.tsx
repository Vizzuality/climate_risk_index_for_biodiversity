import type { SVGProps } from "react";

export function MinusIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.4 8C2.4 7.70545 2.63878 7.46667 2.93333 7.46667H13.0667C13.3612 7.46667 13.6 7.70545 13.6 8C13.6 8.29455 13.3612 8.53333 13.0667 8.53333H2.93333C2.63878 8.53333 2.4 8.29455 2.4 8Z"
      />
    </svg>
  );
}
