import { Card, Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../services/dashboardApi";


export default function Login() {
    const navigate = useNavigate();

    const handleLogin = async (values) => {
        try {
            const res = await adminLogin({
                username: values.username,
                password: values.password,
            });

            console.log(res.data);

            // Jwt token
            localStorage.setItem("token", res.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    name: res.data.username,
                    role: res.data.role,
                })
            );

            window.dispatchEvent(new Event("userUpdated"));

            message.success("login successful");

            navigate("/");
        } catch (error) {
            console.log(error);

            message.error(
                error.response?.data?.message ||
                error.response?.data?.detail ||
                "invalid username or password"
            );
        }
    };

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Card title="Quench Quest Admin Login" style={{ width: 400 }}>
                <Form layout="vertical" onFinish={handleLogin}>
                    <Form.Item
                        label="Username"
                        name="username"
                        rules={[
                            {
                                required: true,
                                message: "Please enter Username",
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: "Please enter password",
                            },
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block>
                        Login
                    </Button>
                </Form>
            </Card>
        </div>
    );
}