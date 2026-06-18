import { Modal, Form, Input, Button, Select, message } from "antd";
import { useEffect } from "react";
import { updateVolunteer } from "../services/dashboardApi";

const { Option } = Select;

export default function EditVolunteer({ open, onClose, data, onSuccess }) {
  const [form] = Form.useForm();

  // fill form when user clicks edit
  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        name: data.name,
        email: data.email,
        phone: data.phone,
        gender: data.gender,
        location: data.location,
        skills: data.skills,
        availability: data.availability,
      });
    }
  }, [data]);

  const handleUpdate = async (values) => {
    try {
      await updateVolunteer(data.id || data.volunteer_id, values);

      message.success("Volunteer updated successfully");

      onClose();
      onSuccess?.();
    } catch (error) {
      console.log(error);

      message.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Update failed"
      );
    }
  };

  return (
    <Modal
      title="Edit Volunteer"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleUpdate}>

        {/* NAME */}
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        {/* EMAIL */}
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>

        {/* PHONE */}
        <Form.Item
          name="phone"
          label="Phone"
          rules={[
            { required: true },
            { pattern: /^[0-9]{10}$/, message: "Enter 10 digit number" }
          ]}
        >
          <Input />
        </Form.Item>

        {/* GENDER */}
        <Form.Item name="gender" label="Gender">
          <Select>
            <Option value="male">Male</Option>
            <Option value="female">Female</Option>
            <Option value="other">Other</Option>
          </Select>
        </Form.Item>

        {/* LOCATION */}
        <Form.Item name="location" label="Location">
          <Input />
        </Form.Item>

        {/* SKILLS */}
        <Form.Item name="skills" label="Skills">
          <Input />
        </Form.Item>

        {/* AVAILABILITY */}
        <Form.Item name="availability" label="Availability">
          <Select>
            <Option value="weekdays">Weekdays</Option>
            <Option value="weekends">Weekends</Option>
            <Option value="evenings">Evenings</Option>
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Update Volunteer
        </Button>

      </Form>
    </Modal>
  );
}