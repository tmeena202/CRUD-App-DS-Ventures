import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Loader from "./components/Loader";

import { getUsers, addUser, updateUser, deleteUser } from "./api/userAPI";

export default function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({});
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await getUsers();
    setUsers(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateUser(editId, formData);
      setEditId(null);
    } else {
      await addUser(formData);
    }

    setFormData({});
    fetchUsers();
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setFormData(user);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          React CRUD User Manager
        </h1>

        <UserForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          editMode={editId !== null}
        />

        {loading ? (
          <Loader />
        ) : (
          <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
