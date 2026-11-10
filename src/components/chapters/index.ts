import type { ChapterId } from "@/content";
import { Back } from "./Back";
import { Builders } from "./Builders";
import { Contact } from "./Contact";
import { Events } from "./Events";
import { Season1 } from "./Season1";
import { Season2 } from "./Season2";
import { Team } from "./Team";
import { Why } from "./Why";

export const CHAPTER_VIEWS: Record<ChapterId, () => React.ReactNode> = {
  season2: Season2,
  why: Why,
  season1: Season1,
  builders: Builders,
  events: Events,
  team: Team,
  back: Back,
  contact: Contact,
};
