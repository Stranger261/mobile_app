export type TodoDetails = {
  id: string;
  todo: string;
  time: Date;
  isFinished: boolean;
  repeated: Repeated[];
};

export type Repeated =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

export type FilterValue = boolean | null;
