import { DAY_OF_WEEK } from "./variables";

export type InputType = "text" | "email" | "phone" | "password" | "number";

export type DayOfWeek = (typeof DAY_OF_WEEK)[number];
