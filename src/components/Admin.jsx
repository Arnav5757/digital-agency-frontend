import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/contact/getContactInfo"
      );

      setContacts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!contacts.length) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-3xl">Loading...</h1>
    </div>
  );
}

  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-12 text-center">
          Admin Dashboard
        </h1>

        <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-3xl backdrop-blur-lg">

          <table className="w-full text-left">

            <thead className="bg-white/10">

              <tr>
                <th className="p-5">Full Name</th>
                <th className="p-5">Email</th>
                <th className="p-5">Description</th>
                <th className="p-5">Created At</th>
              </tr>

            </thead>

            <tbody>

              {contacts.map((contact) => (
                <tr
                  key={contact._id}
                  className="border-t border-white/10"
                >
                  <td className="p-5">
                    {contact.fullName}
                  </td>

                  <td className="p-5">
                    {contact.email}
                  </td>

                  <td className="p-5">
                    {contact.description}
                  </td>

                  <td className="p-5">
                    {new Date(
                      contact.createdAt
                    ).toLocaleString()}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}