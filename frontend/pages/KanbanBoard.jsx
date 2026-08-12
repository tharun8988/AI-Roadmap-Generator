import { useEffect, useState } from "react";
import {
    DragDropContext,
    Droppable,
    Draggable
} from "@hello-pangea/dnd";
import axios from "../utils/api";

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

function Kanban({ milestoneId }) {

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

            const response = await axios.get(
                `/milestones/${milestoneId}/tasks`
            );

            const fetchedTasks = response.data.tasks;

            const groupedTasks = {
                "Not Started": [],
                "In Progress": [],
                "Completed": []
            };

            fetchedTasks.forEach(task => {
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

        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const oldStatus = source.droppableId;
        const newStatus = destination.droppableId;

        const movedTask = tasks[oldStatus].find(
            task => task._id === draggableId
        );

        if (!movedTask) return;

        const newTasks = {
            ...tasks
        };

        newTasks[oldStatus] = newTasks[oldStatus].filter(
            task => task._id !== draggableId
        );

        const updatedTask = {
            ...movedTask,
            status: newStatus
        };

        newTasks[newStatus] = [
            ...newTasks[newStatus],
            updatedTask
        ];

        setTasks(newTasks);

        try {

            await axios.patch(
                `/tasks/${draggableId}`,
                {
                    status: newStatus
                }
            );

        } catch (err) {

            // Restore old state if API fails
            fetchTasks();

            setError(
                err.response?.data?.message ||
                "Failed to update task status"
            );
        }
    };

    if (loading) {
        return <h2>Loading tasks...</h2>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>

            <h1>Kanban Board</h1>

            <DragDropContext onDragEnd={handleDragEnd}>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        padding: "20px"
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
                                            border: "1px solid #ccc"
                                        }}
                                    >

                                        <h2>
                                            {column.title}
                                        </h2>

                                        {tasks[columnId].map(
                                            (task, index) => (

                                                <Draggable
                                                    key={task._id}
                                                    draggableId={task._id}
                                                    index={index}
                                                >
                                                    {(provided) => (

                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            style={{
                                                                padding: "15px",
                                                                marginBottom: "10px",
                                                                border: "1px solid #ddd",
                                                                background: "white",
                                                                ...provided.draggableProps.style
                                                            }}
                                                        >

                                                            <h3>
                                                                {task.title}
                                                            </h3>

                                                            <p>
                                                                {task.description}
                                                            </p>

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
}

export default Kanban;