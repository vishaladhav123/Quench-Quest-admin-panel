import { Card, Form, Input, Button, message } from "antd";
import { useState, useEffect } from "react";
import { getProfile, updateProfile } from "../services/dashboardApi";
import { useNavigate } from "react-router-dom";
export default function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();

        console.log("PROFILE DATA:", res.data);

        setUsername(res.data.username || "");
        setEmail(res.data.email || "");
        setPhone(res.data.phone || "");
        setLocation(res.data.location || "");
        setRole(res.data.choice || "");
      } catch (error) {
        console.log(error);
        message.error("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  // Update Profile
  const handleSave = async () => {
    try {
      const payload = {
        username,
        email,
        phone,
        location,
      };

      const res = await updateProfile(payload);

      message.success(
        res.data?.message || "Profile Updated Successfully"
      );

      // reload profile
      const profile = await getProfile();

      setUsername(profile.data.username);
      setEmail(profile.data.email);
      setPhone(profile.data.phone);
      setLocation(profile.data.location);
      setRole(profile.data.choice);
    localStorage.setItem(
  "user",
  JSON.stringify({
    name: username,
    username: username,
    email,
    phone,
    location,
    role,
  })
);

      window.dispatchEvent(new Event("userUpdated"));
      navigate("/");
    } catch (error) {
      console.log(error);

      message.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        JSON.stringify(error.response?.data) ||
        "Update Failed"
      );
    }
  };

  return (
    <Card title="My Profile">
      <Form layout="vertical">

        <Form.Item label="Username">
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Email">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Phone">
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Location">
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Role">
          <Input value={role} disabled />
        </Form.Item>

        <Form.Item>
          <Button type="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
}