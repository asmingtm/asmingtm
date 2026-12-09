import { MdChevronRight } from "react-icons/md";

export interface ProjectItemProps{
    imgSrc?: string;
    title: string;
    summary: string;
    tags?: string[];
}

export function ProjectItem({ imgSrc = "", summary, title, tags = [] }: ProjectItemProps) {
    return (
        <li className="project-item">
            <img src={imgSrc} alt={title} className="project-icon" />
            <svg className="project-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="hsl(0, 0%, 40%)">
                <path d="M5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm2-4H17q0.3,0 0.45-0.27T17.4,16.2l-2.75-3.68q-0.15-0.2-0.4-0.2t-0.4,0.2L11.25,16L9.4,13.52q-0.15-0.2-0.4-0.2t-0.4,0.2l-2,2.68q-0.2,0.25-0.05,0.53T7,17Z" />
            </svg>
            <h1 className="project-title">{title}</h1>
            <p className="project-summary">{summary}</p>
            <ol className="project-tags">
                {
                    tags.map(tag => <li key={tag}>{tag}</li>)
                }
            </ol>
            <MdChevronRight className="project-view" />
        </li>
    );
}