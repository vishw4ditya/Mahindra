import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

export default function ContactMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    api.get("/contact").then((res) => setMessages(res.data));
  }, []);

  return (
    <AdminLayout title="Contact Messages">
      <table className="admin-table">
        <thead>
          <tr><th>Date</th><th>Name</th><th>Email</th><th>Number</th><th>Subject</th><th>Message</th></tr>
        </thead>
        <tbody>
          {messages.map((m) => (
            <tr key={m._id}>
              <td>{new Date(m.createdAt).toLocaleDateString()}</td>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.number}</td>
              <td>{m.subject}</td>
              <td>{m.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!messages.length && <p>No messages yet.</p>}
    </AdminLayout>
  );
}
