import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Column from "../components/Column";
import CreateTaskModal from "../components/CreateTaskModal";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi";
import { DragDropContext } from "@hello-pangea/dnd";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const { data } = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (task) => {
    await createTask(task);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleEdit = async (id, updatedData) => {
    await updateTask(id, updatedData);
    fetchTasks();
  };

  const handleDragEnd = async (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    const statusMap = {
      "0": "pending",
      "1": "in-progress",
      "2": "completed",
    };

    const newStatus = statusMap[destination.droppableId];
    const task = tasks.find((t) => t._id.toString() === draggableId);

    if (task && task.status !== newStatus) {
      await updateTask(draggableId, { status: newStatus });
      fetchTasks();
    }
  };

  const columns = {
    "0": { title: "To Do", tasks: tasks.filter((t) => t.status === "pending") },
    "1": { title: "In Progress", tasks: tasks.filter((t) => t.status === "in-progress") },
    "2": { title: "Done", tasks: tasks.filter((t) => t.status === "completed") },
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-50 via-blue-50 to-green-50">
      <Navbar />

      <div className="p-6 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">
          My TaskFlow Dashboard
        </h1>

        <CreateTaskModal onCreate={handleCreate} />

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex gap-6 overflow-x-auto py-2">
            {Object.entries(columns).map(([id, column]) => (
              <Column
                key={id}
                columnId={id}
                title={column.title}
                tasks={column.tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default Dashboard;
