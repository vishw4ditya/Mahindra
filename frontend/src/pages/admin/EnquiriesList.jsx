import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

export default function EnquiriesList() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    api.get("/enquiries").then((res) => setEnquiries(res.data));
  }, []);

  return (
    <AdminLayout title="Enquiries">
      <table className="admin-table">
        <thead>
          <tr><th>Date</th><th>Product</th><th>Name</th><th>Mobile</th><th>Address</th><th>Message</th></tr>
        </thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e._id}>
              <td>{new Date(e.createdAt).toLocaleDateString()}</td>
              <td>{e.productName} ({e.productCode})</td>
              <td>{e.name}</td>
              <td>{e.mobileNo}</td>
              <td>{e.address}</td>
              <td>{e.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!enquiries.length && <p>No enquiries yet.</p>}
    </AdminLayout>
  );
}
