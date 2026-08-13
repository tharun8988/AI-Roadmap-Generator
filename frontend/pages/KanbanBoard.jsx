
import { useEffect, useState } from "react";
import {
    DragDropContext,
    Droppable,
    Draggable
} from "@hello-pangea/dnd";
import { useParams } from "react-router-dom";
import api from "../utils/api";

const columns = {
    "Not Started": {
        title: "Not Started"
    },
    "In Progress": {
        title: "In Progress"
    },
    "Completed": {
        title: "Completed"
    }
};

const KanbanBoard = () => {
    console.log("KANBAN BOARD LOADED");

    const { milestoneId } = useParams();

    const [tasks, setTasks] = useState({
        "Not Started": [],
        "In Progress": [],
        "Completed": []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchTasks();
    }, [milestoneId]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                `/milestones/${milestoneId}/tasks`
            );

            const fetchedTasks = response.data.tasks;

            const groupedTasks = {
                "Not Started": [],
                "In Progress": [],
                "Completed": []
            };

            fetchedTasks.forEach((task) => {
                if (groupedTasks[task.status]) {
                    groupedTasks[task.status].push(task);
                }
            });

            setTasks(groupedTasks);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDragEnd = async (result) => {

        const { source, destination, draggableId } = result;

        // Dropped outside a column
        if (!destination) {
            return;
        }

        // Same position
        if (
            source.droppableId === destination.droppableId &&
            source.index === destination.index
        ) {
            return;
        }

        const oldStatus = source.droppableId;
        const newStatus = destination.droppableId;

        const movedTask = tasks[oldStatus].find(
            (task) => task._id === draggableId
        );

        if (!movedTask) {
            return;
        }

        // Create a copy of current state
        const updatedTasks = {
            ...tasks,
            [oldStatus]: [...tasks[oldStatus]],
            [newStatus]: [...tasks[newStatus]]
        };

        // Remove task from old column
        updatedTasks[oldStatus] = updatedTasks[
            oldStatus
        ].filter((task) => task._id !== draggableId);

        // Update status locally
        const updatedTask = {
            ...movedTask,
            status: newStatus
        };

        // Add task to new column
        updatedTasks[newStatus].splice(
            destination.index,
            0,
            updatedTask
        );

        // Update UI immediately
        setTasks(updatedTasks);

        // If status did not change, only order changed
        if (oldStatus === newStatus) {
            return;
        }

        try {

            await api.patch(
                `/tasks/${draggableId}`,
                {
                    status: newStatus
                }
            );

        } catch (err) {

            // Backend update failed.
            // Reload tasks to restore correct state.
            await fetchTasks();

            setError(
                err.response?.data?.message ||
                "Failed to update task status"
            );
        }
    };

    if (loading) {
        return (
            <div>
                <h2>Loading Kanban Board...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>

                <button onClick={fetchTasks}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div>

            <h1>Kanban Board</h1>

            <DragDropContext
                onDragEnd={handleDragEnd}
            >

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        padding: "20px",
                        alignItems: "flex-start"
                    }}
                >

                    {Object.entries(columns).map(
                        ([columnId, column]) => (

                            <Droppable
                                key={columnId}
                                droppableId={columnId}
                            >
                                {(provided) => (

                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        style={{
                                            width: "300px",
                                            minHeight: "400px",
                                            padding: "15px",
                                            border: "1px solid #ccc",
                                            borderRadius: "8px"
                                        }}
                                    >

                                        <h2>
                                            {column.title}
                                        </h2>

                                        {tasks[columnId].map(
                                            (task, index) => (

                                                <Draggable
                                                    key={task._id}
                                                    draggableId={
                                                        task._id.toString()
                                                    }
                                                    index={index}
                                                >
                                                    {(provided) => (

                                                        <div
                                                            ref={
                                                                provided.innerRef
                                                            }
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            style={{
                                                                padding: "15px",
                                                                marginBottom: "10px",
                                                                border: "1px solid #ddd",
                                                                borderRadius: "6px",
                                                                backgroundColor: "white",
                                                                ...provided
                                                                    .draggableProps
                                                                    .style
                                                            }}
                                                        >

                                                            <h3>
                                                                {task.title}
                                                            </h3>

                                                            {task.description && (
                                                                <p>
                                                                    {
                                                                        task.description
                                                                    }
                                                                </p>
                                                            )}

                                                        </div>

                                                    )}
                                                </Draggable>

                                            )
                                        )}

                                        {provided.placeholder}

                                    </div>

                                )}
                            </Droppable>

                        )
                    )}

                </div>

            </DragDropContext>

        </div>
    );
};

export default KanbanBoard;