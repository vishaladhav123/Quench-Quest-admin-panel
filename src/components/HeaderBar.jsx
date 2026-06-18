import headerStyles from "./styles/headerBarStyles";
import { Layout, Input, Avatar, Dropdown } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
const { Header } = Layout;

export default function HeaderBar({
  collapsed,
  setCollapsed,
}) {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || {}
  );

  useEffect(() => {
    const updateUser = () => {
      setUser(
        JSON.parse(localStorage.getItem("user")) || {}
      );
    };

    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("userUpdated", updateUser);
    };
  }, []);

  const profileItems = [
    {
      key: "1",
      label: "My Profile",
    },

    {
      key: "3",
      label: "Logout",
    },
  ];

  return (
    <Header style={headerStyles.header}>
      {/* Left Side */}
      <div style={headerStyles.leftContainer}>
        {collapsed ? (
          <MenuUnfoldOutlined
            onClick={() => setCollapsed(false)}
            style={headerStyles.menuIcon}
          />
        ) : (
          <MenuFoldOutlined
            onClick={() => setCollapsed(true)}
            style={headerStyles.menuIcon}
          />
        )}

        <h2 style={headerStyles.title}>
          Quench Quest
        </h2>
      </div>

      {/* Right Side */}
      <div style={headerStyles.rightContainer}>


        <Dropdown
          menu={{
            items: profileItems,
            onClick: ({ key }) => {
              if (key === "1") {
                navigate("/profile");
              }

              if (key === "3") {
                localStorage.removeItem("user");
                localStorage.removeItem("token");

                setUser({});

                alert("Logged Out Successfully");
                navigate("/login");
              }
            },
          }}
        >
          <div style={headerStyles.profile}>
            <Avatar size="large">
              {(user?.username || user?.name || "").charAt(0).toUpperCase()}
            </Avatar>

            <span style={headerStyles.username}>
              {user?.username || user?.name || ""}
            </span>
          </div>
        </Dropdown>
      </div>
    </Header>
  );
}