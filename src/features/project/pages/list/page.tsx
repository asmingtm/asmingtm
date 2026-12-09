import { AlertHeader, PageHeader } from "@components";
import { ProjectItem } from "../../components/ProjectItem";
import { useEffect, useState } from "react";
import { ASSET_ROADBLOCK } from "@consts";

export function ProjectListPage() {
    const [alert, setAlert] = useState(true);

    useEffect(() => {
        const alertValue = localStorage.getItem("alert");
        if(alertValue === "hidden"){
            setAlert(false)
        }
    }, []);

    return (
        <main id="page-project-list" className="page">
            <AlertHeader setState={setAlert} state={alert} label="This website is still under development.." />
            <PageHeader title="My Projects" />
            <ul className="project-list">
                <ProjectItem
                    imgSrc={ASSET_ROADBLOCK}
                    title="Spinly"
                    summary="Spin wheel, land on random results."
                    tags={["React", "Express", "Mongoose"]}
                />
                <ProjectItem
                    imgSrc={ASSET_ROADBLOCK}
                    title="Finrum"
                    summary="Shelf manager for small businesses."
                    tags={["Typescript", "Express", "Mongoose"]}
                />
            </ul>
        </main>
    );
}