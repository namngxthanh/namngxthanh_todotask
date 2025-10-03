import React from "react";
import TaskEmptyState from "./TaskEmptyState";
import TaskCard from "./TaskCard";

const TaskList = ({ filteredTasks, filter, handleTaskChanged }) => {
    // let filter = "all";
    // Temp data
    // const  = [
    //     {
    //         _id: "1",
    //         title: "learning React",
    //         status: "active",
    //         completedAt: null,
    //         createdAt: new Date(),
    //     },
    //     {
    //         _id: "2",
    //         title: "learning JavaScript",
    //         status: "complete",
    //         completedAt: new Date(),
    //         createdAt: new Date(),
    //     },
    // ];
    if (!filteredTasks || filteredTasks.length === 0) {
        return <TaskEmptyState filter={filter} />;
    }
    return (
        <div className="space-y-3">
            {filteredTasks.map((task, index) => (
                <TaskCard
                    key={task._id ?? index}
                    task={task}
                    index={index}
                    handleTaskChanged={handleTaskChanged}
                />
            ))}
        </div>
    );
};

export default TaskList;
