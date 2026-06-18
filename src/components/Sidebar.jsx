import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  HomeOutlined,
  TeamOutlined,
  UserOutlined,
  HeartOutlined,
  FundOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Sider } = Layout;

export default function Sidebar({ collapsed }) {
  const navigate = useNavigate();

  return (
    <Sider trigger={null} collapsible collapsed={collapsed}>
      <div
        style={{
          color: "white",
          textAlign: "center",
          padding: "20px",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        {collapsed ? "QQ" : "Quench Quest"}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={["1"]}
        onClick={({ key }) => {
          const routes = {
            "1": "/",
            // "2": "/home",
            // "3": "/beneficiaries",
            "4": "/volunteers",
            // "5": "/donations",
            // "6": "/campaigns",

          };

          navigate(routes[key]);
        }}
        items={[
          {
            key: "1",
            icon: <DashboardOutlined />,
            label: "Dashboard",
          },
          // {
          //   key: "2",
          //   icon: <HomeOutlined />,
          //   label: "Home",
          // },
          // {
          //   key: "3",
          //   icon: <TeamOutlined />,
          //   label: "Beneficiaries",
          // },
          {
            key: "4",
            icon: <UserOutlined />,
            label: "Volunteers",
          },
          // {
          //   key: "5",
          //   icon: <HeartOutlined />,
          //   label: "Donations",
          // },
          // {
          //   key: "6",
          //   icon: <FundOutlined />,
          //   label: "Campaigns",
          // },

        ]}
      />
    </Sider>
  );
}