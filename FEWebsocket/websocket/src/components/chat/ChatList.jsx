import React, { useState, useEffect } from "react";
import { userApi } from "../../api/userApi";
import { useRecoilValue } from "recoil";
import { userState } from "../../recoil/user";

const ChatList = ({ onSelectUser }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const userRecoil = useRecoilValue(userState);
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const res = await userApi.getAllUsers();
                if (res.succeeded) {
                    setUsers(res.data);
                } else {
                    setError(res.message || "Lỗi khi lấy dữ liệu");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) return <p className="text-blue-500">Đang tải...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <h2 className="p-4 font-bold text-lg border-b">{userRecoil.userName}</h2>
            <div className="overflow-y-auto max-h-full">
                {users.filter((u) => u.userId !== userRecoil.userId).map((user) => (
                    <div
                        key={user.userId}
                        className="p-4 cursor-pointer hover:bg-gray-100"
                        onClick={() => onSelectUser(user)}
                    >
                        {user.userName}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChatList;
