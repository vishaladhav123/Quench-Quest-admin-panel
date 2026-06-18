import { useState, useEffect, useContext } from "react";
import { Table, Input, Spin, Button } from "antd";
import { getVolunteers } from "../services/dashboardApi";
import { SearchContext } from "../context/SearchContext";

import AddVolunteer from "../components/AddVolunteer";
import EditVolunteer from "../components/EditVolunteer";

export default function Volunteers() {
  const { search, setSearch } = useContext(SearchContext);

  const [page, setPage] = useState(1);
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);

  // debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // FETCH DATA
  const fetchVolunteers = async (p = 1, s = "") => {
    try {
      setLoading(true);

      const res = await getVolunteers(p, s);

      console.log("API RESPONSE:", res.data);

      setVolunteers(res.data.volunteers || []);
      setTotal(res.data.pagination?.count || res.data.count || 0);
    } catch (error) {
      console.log(error);
      setVolunteers([]);
    } finally {
      setLoading(false);
    }
  };

  // reload when page/search changes
  useEffect(() => {
    fetchVolunteers(page, debouncedSearch);
  }, [page, debouncedSearch]);

  const columns = [
    { title: "Volunteer ID", dataIndex: "volunteer_id" },
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Gender", dataIndex: "gender" },
    { title: "Location", dataIndex: "location" },
    { title: "Phone", dataIndex: "phone" },

    {
      title: "Action",
      render: (_, record) => (
        <Button
          type="link"
          onClick={() => {
            setSelectedVolunteer(record);
            setEditOpen(true);
          }}
        >
          ✏️ Edit
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Volunteers</h1>

      {/* SEARCH + ADD */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <Input
          placeholder="Search volunteers..."
          value={search}
          allowClear
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 300 }}
        />

        <Button type="primary" onClick={() => setOpen(true)}>
          Add Volunteer
        </Button>
      </div>

      {/* TABLE */}
      <Spin spinning={loading}>
        <Table
          dataSource={volunteers}
          columns={columns}
          rowKey={(r) => r.volunteer_id || r.id}
          pagination={{
            current: page,
            pageSize: 10,
            total: total,
            showSizeChanger: false,
            onChange: (p) => {
              setPage(p);
            },
          }}
        />
      </Spin>

      {/* ADD */}
      <AddVolunteer
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={() => fetchVolunteers(page, debouncedSearch)}
      />

      {/* EDIT */}
      <EditVolunteer
        open={editOpen}
        onClose={() => setEditOpen(false)}
        data={selectedVolunteer}
        onSuccess={() => fetchVolunteers(page, debouncedSearch)}
      />
    </div>
  );
}