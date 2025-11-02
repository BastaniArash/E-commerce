import React, { useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { FaCheck, FaLock } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { updateUser } from "../api/requests/AdminUpdateUser";
import toast from "react-hot-toast";

interface AdminUsersTableRowProps {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  editUser: (id: string, field: "name" | "email", value: string) => void;
  deleteUser: (id: string, isAdmin: boolean) => void;
  changeRole: (id: string, isAdmin: boolean) => void;
}

const AdminUsersTableRow = ({
  id,
  name,
  email,
  isAdmin,
  editUser,
  deleteUser,
  changeRole,
}: AdminUsersTableRowProps) => {
  const [editingField, setEditingField] = useState<"name" | "email" | null>(
    null
  );
  const [fieldValue, setFieldValue] = useState("");

  const startEdit = (field: "name" | "email") => {
    setEditingField(field);
    setFieldValue(field === "name" ? name : email);
  };

  const cancelEdit = () => {
    setEditingField(null);
    setFieldValue("");
  };
  const saveEdit = async () => {
    if (!editingField || fieldValue.trim() === "") return;

    try {
      const data =
        editingField === "name"
          ? { username: fieldValue.trim() }
          : { email: fieldValue.trim() };

      await updateUser(id, data);
      editUser(id, editingField, fieldValue.trim());
      toast.success("✅ تغییرات ذخیره شد!");
    } catch (error) {
      console.error("❌ Error updating user:", error);
      toast.error("خطا در ذخیره تغییرات!");
    } finally {
      setEditingField(null);
      setFieldValue("");
    }
  };

  

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <tr>
      <td>{id}</td>
      <td>
        {editingField === "name" ? (
          <div className="flex items-center gap-2">
            <button
              onClick={saveEdit}
              title="save"
              className="text-green-500 cursor-pointer"
            >
              <FaCheck />
            </button>
            <input
              value={fieldValue}
              onChange={(e) => setFieldValue(e.target.value)}
              onKeyDown={onKeyDown}
              className="border px-2 py-1 rounded bg-[#FFFFFF] dark:bg-[#141516] text-[#58616C] dark:text-[#9CA3AF] border-[#CED2D7] dark:border-[#3F4043]"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => startEdit("name")}
              title="edit name"
              className="cursor-pointer"
            >
              <BiEditAlt size={18} />
            </button>
            <span>{name}</span>
          </div>
        )}
      </td>
      <td>
        {editingField === "email" ? (
          <div className="flex items-center gap-2">
            <button
              onClick={saveEdit}
              title="save"
              className="text-green-500 cursor-pointer"
            >
              <FaCheck />
            </button>
            <input
              value={fieldValue}
              onChange={(e) => setFieldValue(e.target.value)}
              onKeyDown={onKeyDown}
              className="border px-2 py-1 rounded bg-[#FFFFFF] dark:bg-[#141516] text-[#58616C] dark:text-[#9CA3AF] border-[#CED2D7] dark:border-[#3F4043]"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => startEdit("email")}
              title="edit email"
              className="cursor-pointer"
            >
              <BiEditAlt size={18} />
            </button>
            <span>{email}</span>
          </div>
        )}
      </td>
      <td className="text-center">{isAdmin ? "✅" : "❌"}</td>
      <td className="text-center flex justify-center gap-2">
        <button
          title="delete row"
          onClick={() => deleteUser(id, isAdmin)}
          className="cursor-pointer"
        >
          <FaTrashCan className="text-red-400 hover:text-red-600" />
        </button>
        <button
          title="change role"
          className="cursor-pointer"
          onClick={() => changeRole(id, isAdmin)}
        >
          <FaLock className="text-yellow-300 hover:text-yellow-500" />
        </button>
      </td>
    </tr>
  );
};

export default AdminUsersTableRow;
