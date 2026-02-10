import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";

const TaskCard = ({ task, index, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    onEdit(task._id, { title, description });
    setIsEditing(false);
  };

  return (
    <Draggable draggableId={task._id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`mb-3 p-4 rounded-xl shadow-md transition-all duration-300 ${
            snapshot.isDragging
              ? "bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 shadow-2xl"
              : "bg-white hover:scale-105 hover:shadow-xl"
          }`}
        >
          {isEditing ? (
            <>
              <input
                type="text"
                className="border p-2 w-full mb-2 rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="border p-2 w-full mb-2 rounded"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex gap-2 justify-end">
                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-300 px-3 py-1 rounded-lg text-sm"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 className="font-semibold text-lg text-gray-700">{task.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{task.description}</p>
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-blue-500 font-medium text-sm hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(task._id)}
                  className="text-red-500 font-medium text-sm hover:underline"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
