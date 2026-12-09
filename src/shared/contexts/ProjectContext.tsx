import { createContext } from "react";
import type { ProviderProps, ProjectType } from "@types";

const projects: ProjectType[] = [
    {
        name: "Fretly",
        description: "A guitar tab editor",
        icon: "/",
        tags: ["Guitar"],
        github: "/iotastd/fretly"
    }
];

export const ProjectContext = createContext<ProjectType[]>([]);

export function ProjectProvider({ children }: ProviderProps){
    return(
        <ProjectContext value={projects}>
            { children }
        </ProjectContext>
    );
}