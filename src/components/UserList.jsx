export default function UserList({ users, onEdit, onDelete }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-700">User List</h2>

      {users.length === 0 && (
        <p className="text-gray-500 text-center">No users found.</p>
      )}

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex justify-between items-center bg-gray-50 p-4 rounded-xl shadow-sm"
          >
            <div>
              <p className="font-bold text-gray-800">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-600">{user.phone}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(user)}
                className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(user.id)}
                className="px-4 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
