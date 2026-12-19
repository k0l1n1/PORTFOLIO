import type { SVGProps } from "react";

import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/ui/BrandIcons";
import type { SocialPlatform } from "@/types/portfolio";

interface BrandIconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  platform: SocialPlatform;
}

export function BrandIcon({ platform, ...props }: BrandIconProps) {
  switch (platform) {
    case "github":
      return <GitHubIcon {...props} />;
    case "linkedin":
      return <LinkedInIcon {...props} />;
    case "instagram":
      return <InstagramIcon {...props} />;
    case "x":
      return <XIcon {...props} />;
  }
}
