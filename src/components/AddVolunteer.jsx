import { Modal, Form, Input, Button, Select, message, Row, Col } from "antd";
import { addVolunteer } from "../services/dashboardApi";

const { Option } = Select;

export default function AddVolunteer({ open, onClose, onSuccess }) {
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      await addVolunteer(values);

      message.success("Volunteer Added Successfully");

      form.resetFields();
      onClose();

      if (onSuccess) onSuccess();
    } catch (error) {
      console.log("ERROR:", error.response?.data);

      // show backend exact message
      message.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        JSON.stringify(error.response?.data) ||
        "Failed to add volunteer"
      );
    }
  };

  return (
    <Modal
      title="Add Volunteer"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
       <Row gutter={16}>
  {/* NAME */}
  <Col xs={24} md={12}>
    <Form.Item
      name="name"
      label="Name"
      rules={[
        { required: true, message: "Name is required" },
        {
          pattern: /^[A-Za-z\s]+$/,
          message: "Name should contain only letters",
        },
      ]}
    >
      <Input placeholder="Enter name" />
    </Form.Item>
  </Col>

  {/* EMAIL */}
  <Col xs={24} md={12}>
    <Form.Item
      name="email"
      label="Email"
      rules={[
        { required: true, message: "Email is required" },
        {
          type: "email",
          message: "Enter valid email address",
        },
      ]}
    >
      <Input placeholder="Enter email" />
    </Form.Item>
  </Col>

  {/* PHONE */}
  <Col xs={24} md={12}>
    <Form.Item
      name="phone"
      label="Phone"
      rules={[
        { required: true, message: "Phone is required" },
        {
          pattern: /^[0-9]{10}$/,
          message: "Phone must be 10 digits",
        },
      ]}
    >
      <Input placeholder="Enter phone number" />
    </Form.Item>
  </Col>

  {/* GENDER */}
  <Col xs={24} md={12}>
    <Form.Item
      name="gender"
      label="Gender"
      rules={[{ required: true }]}
    >
      <Select placeholder="Select gender">
        <Option value="Male">Male</Option>
        <Option value="Female">Female</Option>
        <Option value="Other">Other</Option>
      </Select>
    </Form.Item>
  </Col>

  {/* LOCATION */}
  <Col xs={24} md={12}>
    <Form.Item
      name="location"
      label="Location"
      rules={[{ required: true }]}
    >
      <Input placeholder="Enter location" />
    </Form.Item>
  </Col>

  {/* SKILLS */}
  <Col xs={24} md={12}>
    <Form.Item
      name="skills"
      label="Skills"
      rules={[{ required: true }]}
    >
      <Input placeholder="Enter skills" />
    </Form.Item>
  </Col>

  {/* AVAILABILITY */}
  <Col xs={24} md={12}>
    <Form.Item
      name="availability"
      label="Availability"
      rules={[{ required: true }]}
    >
      <Select placeholder="Select availability">
        <Option value="weekdays">Weekdays</Option>
        <Option value="weekends">Weekends</Option>
        <Option value="evenings">Evenings</Option>
      </Select>
    </Form.Item>
  </Col>

  {/* BUTTON */}
  <Col span={24}>
    <Button type="primary" htmlType="submit" block>
      Add Volunteer
    </Button>
  </Col>
</Row>
      </Form>
    </Modal>
  );
}