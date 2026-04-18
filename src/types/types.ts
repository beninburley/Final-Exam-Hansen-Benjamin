export type todoItem = {
  description: String;
  priorities: String;
  dueDate: Date;
  status: todoStatus;
};

export type todoStatus = "completed" | "in-progress" | "unstarted";
