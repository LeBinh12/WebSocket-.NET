import { useState } from "react";
import Input from "../components/Common/Input";
import Button from "../components/Common/Button";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
    const [userName, setUserName] = useState("");
    const [passwordHash, setPasswordHash] = useState("");
    const { login, loading, error } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await login(userName, passwordHash);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập</h2>
                <form onSubmit={handleSubmit}>
                    <Input
                        label="Tên đăng nhập"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                    <Input
                        label="Mật khẩu"
                        type="password"
                        value={passwordHash}
                        onChange={(e) => setPasswordHash(e.target.value)}
                    />
                    {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
                    <Button type="submit" disabled={loading}>
                        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Login;
