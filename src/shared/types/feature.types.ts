export type ModalVisibility = "open" | "closed";
export interface ProjectType{
    name: string;
    icon: string;
    description: string;
    tags?: string[];
    github: string;
}