import { useState } from "react";
import { useParams } from "react-router-dom";

const RoadmapReview = () => {
    const { projectId } = useParams();

    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const generateRoadmap = async () => {
        try {
            setLoading(true);
            setError("");
            setRoadmap(null);

            if (!projectId) {
                throw new Error("Project ID is missing");
            }

            const response = await fetch(
                "http://localhost:3500/ai/generate",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",

                        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJVc2VySW5mbyI6eyJpZCI6IjZhNzQ1OTM5Mzk4Y2JmZTMzZWI1MmFkNyIsIm1haWwiOiJ0aGFydW5nYW5uYW1hbmVuaUBnbWFpbC5jb20ifSwiaWF0IjoxNzg2MzM1Mzg5LCJleHAiOjE3ODYzMzYxMDl9.HNDoWfVpyZNvnGM5VKYTC6wvlW1pF4PFfJZXbyB6MC0"
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        projectId
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to generate roadmap"
                );
            }

            setRoadmap(data.roadmap);

        } catch (err) {
            setError(err.message);

        } finally {
            setLoading(false);
        }
    };

    const updateMilestone = (
        milestoneIndex,
        field,
        value
    ) => {
        setRoadmap((previousRoadmap) => {

            const updatedMilestones = [
                ...previousRoadmap.milestones
            ];

            updatedMilestones[milestoneIndex] = {
                ...updatedMilestones[milestoneIndex],
                [field]: value
            };

            return {
                ...previousRoadmap,
                milestones: updatedMilestones
            };
        });
    };

    const updateTask = (
        milestoneIndex,
        taskIndex,
        field,
        value
    ) => {
        setRoadmap((previousRoadmap) => {

            const updatedMilestones = [
                ...previousRoadmap.milestones
            ];

            const updatedTasks = [
                ...updatedMilestones[milestoneIndex].tasks
            ];

            updatedTasks[taskIndex] = {
                ...updatedTasks[taskIndex],
                [field]: value
            };

            updatedMilestones[milestoneIndex] = {
                ...updatedMilestones[milestoneIndex],
                tasks: updatedTasks
            };

            return {
                ...previousRoadmap,
                milestones: updatedMilestones
            };
        });
    };

    const saveRoadmap = async () => {
        try {
            if (!roadmap) {
                setError("Generate a roadmap first");
                return;
            }

            if (!projectId) {
                setError("Project ID is missing");
                return;
            }

            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:3500/ai/save",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJVc2VySW5mbyI6eyJpZCI6IjZhNzQ1OTM5Mzk4Y2JmZTMzZWI1MmFkNyIsIm1haWwiOiJ0aGFydW5nYW5uYW1hbmVuaUBnbWFpbC5jb20ifSwiaWF0IjoxNzg2MzM1Mzg5LCJleHAiOjE3ODYzMzYxMDl9.HNDoWfVpyZNvnGM5VKYTC6wvlW1pF4PFfJZXbyB6MC0"
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        projectId,
                        roadmap
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to save roadmap"
                );
            }

            console.log("Roadmap saved successfully:", data);

            alert("Roadmap saved successfully!");

        } catch (err) {
            console.error("Save roadmap error:", err);
            setError(err.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <h1>Roadmap Review</h1>

            {/* Generate Button */}

            <button
                onClick={generateRoadmap}
                disabled={loading}
            >
                {loading
                    ? "Generating..."
                    : "Generate Roadmap"}
            </button>

            {/* Save Button */}

            <button
                onClick={saveRoadmap}
                disabled={!roadmap || loading}
                style={{
                    marginLeft: "10px"
                }}
            >
                Save Roadmap
            </button>

            {/* Error */}

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            {/* Roadmap */}

            {roadmap && (
                <div>

                    {roadmap.milestones.map(
                        (milestone, milestoneIndex) => (

                            <div
                                key={milestoneIndex}
                                style={{
                                    border: "1px solid black",
                                    padding: "20px",
                                    margin: "20px 0"
                                }}
                            >

                                <h2>
                                    Milestone {milestone.order}
                                </h2>

                                {/* Milestone Title */}

                                <input
                                    type="text"
                                    value={milestone.title}
                                    onChange={(e) =>
                                        updateMilestone(
                                            milestoneIndex,
                                            "title",
                                            e.target.value
                                        )
                                    }
                                />

                                <br />
                                <br />

                                {/* Milestone Description */}

                                <textarea
                                    value={
                                        milestone.description
                                    }
                                    onChange={(e) =>
                                        updateMilestone(
                                            milestoneIndex,
                                            "description",
                                            e.target.value
                                        )
                                    }
                                />

                                <h3>
                                    Tasks
                                </h3>

                                {/* Tasks */}

                                {milestone.tasks.map(
                                    (task, taskIndex) => (

                                        <div
                                            key={taskIndex}
                                            style={{
                                                border: "1px solid gray",
                                                padding: "15px",
                                                margin: "10px 0"
                                            }}
                                        >

                                            <h4>
                                                Task {task.order}
                                            </h4>

                                            {/* Task Title */}

                                            <input
                                                type="text"
                                                value={task.title}
                                                onChange={(e) =>
                                                    updateTask(
                                                        milestoneIndex,
                                                        taskIndex,
                                                        "title",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                            <br />
                                            <br />

                                            {/* Task Description */}

                                            <textarea
                                                value={
                                                    task.description
                                                }
                                                onChange={(e) =>
                                                    updateTask(
                                                        milestoneIndex,
                                                        taskIndex,
                                                        "description",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </div>

                                    )
                                )}

                            </div>

                        )
                    )}

                </div>
            )}

        </div>
    );
};

export default RoadmapReview;