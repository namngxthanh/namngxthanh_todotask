import React from "react";

const Footer = ({ completedTasksCount = 0, activeTasksCount = 0 }) => {
    return (
        <>
            {completedTasksCount + activeTasksCount > 0 && (
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                        {completedTasksCount > 0 && (
                            <>
                                🎉 Greatful! You have done {completedTasksCount}{" "}
                                tasks
                                {activeTasksCount > 0 &&
                                    ` only ${activeTasksCount} tasks, fightinggg 💪🏿`}
                            </>
                        )}
                        {completedTasksCount === 0 && activeTasksCount > 0 && (
                            <>
                                Stop dreaming, let's start doing{" "}
                                {activeTasksCount} task!
                            </>
                        )}
                    </p>
                </div>
            )}
        </>
    );
};

export default Footer;
