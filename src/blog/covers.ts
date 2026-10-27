import oemOdm from "@/assets/blog/oem-odm.jpg";
import manufacturing from "@/assets/blog/manufacturing.jpg";
import prototype from "@/assets/blog/prototype.jpg";
import joints from "@/assets/blog/joints.jpg";
import control from "@/assets/blog/control.jpg";
import ai from "@/assets/blog/ai.jpg";

const topicCovers: Record<string, string> = {
  "oem-vs-odm-robot-manufacturing": oemOdm,
  "robot-manufacturing-stages-idea-to-mass-production": manufacturing,
  "robot-prototype-development-first-12-weeks": prototype,
  "robot-joint-actuators-integrated-joints": joints,
  "robot-control-and-communication-systems": control,
  "ai-software-for-robots-consumer-products": ai,
};

/** Both translations share a cover; an editor-uploaded cover takes precedence. */
export function withBlogCover<T extends { slug: string; cover_image_url: string | null }>(post: T): T {
  return {
    ...post,
    cover_image_url: post.cover_image_url || topicCovers[post.slug.replace(/-zh$/, "")] || null,
  };
}