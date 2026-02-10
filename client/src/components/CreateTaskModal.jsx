import { useState } from "react";

const CreateTaskModal = ({ onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!title) return;

    onCreate({
  title,
  description,
  status: "pending",
});


    setTitle("");
    setDescription("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        className="border p-2 rounded w-64"
        placeholder="Task title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-2 rounded w-96"
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-black text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
};

export default CreateTaskModal;
