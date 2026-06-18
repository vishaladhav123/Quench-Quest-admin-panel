import { useState, useEffect } from "react";
import { Card, Row, Col, Statistic } from "antd";
import { UserOutlined, ManOutlined, WomanOutlined } from "@ant-design/icons";
import { getTotalVolunteers } from "../services/dashboardApi";

export default function Dashboard() {
  const [total, setTotal] = useState(0);
  const [male, setMale] = useState(0);
  const [female, setFemale] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await getTotalVolunteers();

        console.log("DASHBOARD API:", res.data);

        setTotal(res.data.total_volunteers || 0);
        setMale(res.data.male_volunteers || 0);
        setFemale(res.data.female_volunteers || 0);

      } catch (error) {
        console.log(error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <>
      <h1 style={{ marginBottom: "20px" }}>QuenchQuest Dashboard</h1>

      <Row gutter={[16, 16]}>

        <Col span={6}>
          <Card>
            <Statistic
              title="Active Volunteers"
              value={total}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Male Volunteers"
              value={male}
              prefix={<ManOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Female Volunteers"
              value={female}
              prefix={<WomanOutlined />}
            />
          </Card>
        </Col>

      </Row>
    </>
  );
}