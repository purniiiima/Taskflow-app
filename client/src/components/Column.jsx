import TaskCard from "./TaskCard";
import { Droppable } from "@hello-pangea/dnd";

const Column = ({ columnId = "", title = "Untitled", tasks = [], onDelete, onEdit }) => {
  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-2xl p-4 shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <h2 className="font-bold text-xl mb-4 text-indigo-700">{title}</h2>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`min-h-[200px] p-2 rounded-lg transition-colors duration-300 ${
              snapshot.isDraggingOver ? "bg-indigo-50" : "bg-gray-50"
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task._id}
                task={task}
                index={index}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
