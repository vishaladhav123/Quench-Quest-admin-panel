import { Modal, Form, Input, Button, Select, message } from "antd";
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
        
        {/* NAME */}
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

        {/* EMAIL */}
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Email is required" },
            {
              type: "email",
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter valid email address",
            },
          ]}
        >
          <Input placeholder="Enter email" />
        </Form.Item>

        {/* PHONE */}
        <Form.Item
          name="phone"
          label="Phone"
          rules={[
            { required: true, message: "Phone is required" },
            {
              pattern: /^[0-9]{10}$/,
              message: "Phone must be 10 digits number",
            },
          ]}
        >
          <Input placeholder="Enter phone number" />
        </Form.Item>

        {/* GENDER */}
        <Form.Item
          name="gender"
          label="Gender"
          rules={[{ required: true, message: "Gender is required" }]}
        >
          <Select placeholder="Select gender">
            <Option value="Male">Male</Option>
            <Option value="Female">Female</Option>
            <Option value="Other">Other</Option>
          </Select>
        </Form.Item>

        {/* LOCATION */}
        <Form.Item
          name="location"
          label="Location"
          rules={[{ required: true, message: "Location is required" }]}
        >
          <Input placeholder="Enter location" />
        </Form.Item>

        {/* SKILLS */}
        <Form.Item
          name="skills"
          label="Skills"
          rules={[{ required: true, message: "Skills are required" }]}
        >
          <Input placeholder="Enter skills (e.g. Teaching, Driving)" />
        </Form.Item>

        {/* AVAILABILITY */}
        <Form.Item
          name="availability"
          label="Availability"
          rules={[{ required: true, message: "Availability is required" }]}
        >
          <Select placeholder="Select availability">
            <Option value="weekdays">Weekdays</Option>
            <Option value="weekends">Weekends</Option>
            <Option value="evenings">Evenings</Option>
          </Select>
        </Form.Item>

        {/* SUBMIT */}
        <Button type="primary" htmlType="submit" block>
          Add Volunteer
        </Button>
      </Form>
    </Modal>
  );
}