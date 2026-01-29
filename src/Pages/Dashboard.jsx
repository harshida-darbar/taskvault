import React, { useState, useEffect } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

function Dashboard() {
  const [showPop, setShowPop] = useState(false);
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required.").max(10, "Title must be at most 10 characters."),
      description: Yup.string().required("Description is required.").max(250, "Description must be at most 250 characters."),
    }),
    onSubmit: (values, { resetForm }) => {
      const data = JSON.parse(localStorage.getItem("taskvault")) || {};
      let updatedTasks = [];

      if (isEditing) {
        updatedTasks = tasks.map((task) =>
          task.id === editId
            ? { ...task, title: values.title.trim(), desc: values.description.trim() }
            : task
        );
        toast.info("Task updated successfully");
        setIsEditing(false);
        setEditId(null);
      } else {
        const newTask = {
          id: Date.now(),
          title: values.title.trim(),
          desc: values.description.trim(),
        };
        updatedTasks = [...tasks, newTask];
        toast.success("Task added successfully");
      }
      setTasks(updatedTasks);
      data.tasks = updatedTasks;
      localStorage.setItem("taskvault", JSON.stringify(data));
      resetForm();
      setShowPop(false);
    },
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("taskvault")) || {};
    if (data.logindetails) setUser(data.logindetails);
    if (data.tasks) setTasks(data.tasks);
    data.lastPath = "/dashboard";
    localStorage.setItem("taskvault", JSON.stringify(data));
  }, []);

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    const data = JSON.parse(localStorage.getItem("taskvault")) || {};
    data.tasks = updatedTasks;
    localStorage.setItem("taskvault", JSON.stringify(data));
    toast.error("Task deleted successfully");
  };

  const handleEdit = (task) => {
    setShowPop(true);
    setIsEditing(true);
    setEditId(task.id);
    formik.setValues({
      title: task.title,
      description: task.desc,
    });
  };

  return (
    <>
      <div className={`bg-[#f6f6f3] min-h-screen ${showPop ? "backdrop-blur-sm" : ""}`}>
        <div className="bg-white p-4 sm:p-6 lg:p-10">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold 
            bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 
            bg-clip-text text-transparent"
          >
            TaskVault
          </h1>

          {user && (
            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src={user?.photo}
                alt="user"
                className="w-12 h-12 rounded-full border-2 border-purple-500"
              />
              <div className="flex-1">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
                  Welcome, {user.name || "User"}
                </h2>
                <p className="text-gray-500 text-sm">{user.emailid}</p>
              </div>
              <button
                onClick={() => {
                  const lastPath = "/profile";
                  const data = JSON.parse(localStorage.getItem("taskvault")) || {};
                  data.lastPath = lastPath;
                  localStorage.setItem("taskvault", JSON.stringify(data));
                  navigate("/profile");
                }}
                className="w-full sm:w-auto cursor-pointer bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white px-4 py-2 rounded hover:opacity-90"
              >
                Profile
              </button>
            </div>
          )}
        </div>

        <div className="px-4 sm:px-6 lg:px-10">
          <button
            onClick={() => {
              setShowPop(true);
              setIsEditing(false);
              formik.resetForm();
            }}
            className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700
            w-full max-w-md mx-auto block mt-4 p-4 sm:p-5 rounded font-bold text-white text-lg sm:text-xl outline-none cursor-pointer"
          >
            + Add Task
          </button>

          {tasks.length === 0 ? (
            <div className="bg-white mt-5 p-6 sm:p-10 rounded text-center mx-auto max-w-2xl">
              <h1 className="font-semibold text-lg">No tasks yet</h1>
              <p className="text-gray-500">Start by adding your first task!</p>
            </div>
          ) : (
            <div className="space-y-4 mt-5 max-w-4xl mx-auto">
              {tasks.map((task) => (
                <div key={task.id} className="bg-white p-4 sm:p-6 lg:p-10 rounded shadow-sm">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-lg break-words">{task.title}</p>
                      <p className="text-gray-600 break-words">{task.desc}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <MdEdit
                        size={30}
                        className="text-green-600 cursor-pointer hover:text-green-700"
                        onClick={() => handleEdit(task)}
                      />
                      <RiDeleteBin5Fill
                        size={30}
                        className="text-red-500 cursor-pointer hover:text-red-600"
                        onClick={() => handleDelete(task.id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showPop && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm z-50 p-4">
          <div className="bg-white w-full max-w-md mx-auto p-6 sm:p-8 lg:p-10 rounded-lg shadow-lg border border-gray-300">
            <h1 className="text-lg sm:text-xl font-bold mb-4 text-center">
              {isEditing ? "Update Task" : "Add New Task"}
            </h1>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2 text-gray-600 text-sm sm:text-base">Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter task title"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.title}
                  className="w-full border border-gray-300 h-10 sm:h-12 p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
                />
                {formik.touched.title && formik.errors.title && (
                  <div className="text-red-500 text-xs sm:text-sm mt-1">{formik.errors.title}</div>
                )}
              </div>

              <div>
                <label className="block font-semibold mb-2 text-gray-600 text-sm sm:text-base">Description</label>
                <textarea
                  name="description"
                  rows={3}
                  placeholder="Enter task description"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.description}
                   onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      formik.handleSubmit();
                    }
                  }}
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base resize-none"
                />
                {formik.touched.description && formik.errors.description && (
                  <div className="text-red-500 text-xs sm:text-sm mt-1">{formik.errors.description}</div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowPop(false);
                    setIsEditing(false);
                    setEditId(null);
                    formik.resetForm();
                  }}
                  className="w-full sm:w-1/2 cursor-pointer bg-gray-400 text-white rounded h-10 sm:h-12 hover:bg-gray-500 transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-1/2 cursor-pointer bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white rounded h-10 sm:h-12 hover:opacity-90 transition-opacity text-sm sm:text-base"
                >
                  {isEditing ? "Update" : "Add Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Dashboard;
