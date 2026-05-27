export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name:
    | "Brain"
    | "Code2"
    | "FileCode"
    | "Sparkles";
}