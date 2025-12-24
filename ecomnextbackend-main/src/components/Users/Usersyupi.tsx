"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Button from "../SharedComponents/Button";
import { useAuth } from "@/context/AuthContext";

export default function UsersList() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const { user } = useAuth();
  const token = user.token;

  const fetchUsers = async (pageNum = 1) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4000/api/v1/users/getalluser?page=${pageNum}`, {
        headers: { Authorization: token },
      });
      const data = await res.json();
      setUsers(data.data ?? []);
      setPage(data.page ?? 1);
      setTotalPages(data.totalPages ?? 1);
    } catch (err) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
    // eslint-disable-next-line
  }, [page]);

  const handleExpand = (idx: number) => {
    setExpandedRow(expandedRow === idx ? null : idx);
  };

  const handleAction = (user: any) => {
    toast.info(`Action for ${user.Username}`);
  };

  return (
    <div className="container mx-auto p-6 max-w-full">
      <h2 className="text-xl font-bold mb-4">Users</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <table className="min-w-full bg-white border border-gray-200 text-xs">
            <thead>
              <tr>
                <th className="py-2 px-2 border-b">SerialNo</th>
                <th className="py-2 px-2 border-b">Username</th>
                <th className="py-2 px-2 border-b">SpUsername</th>
                <th className="py-2 px-2 border-b">PlUsername</th>
                <th className="py-2 px-2 border-b">Name</th>
                <th className="py-2 px-2 border-b">PhoneNo</th>
                <th className="py-2 px-2 border-b">Email</th>
                <th className="py-2 px-2 border-b">Gender</th>
                <th className="py-2 px-2 border-b">DOB</th>
                <th className="py-2 px-2 border-b">TW</th>
                <th className="py-2 px-2 border-b">Package</th>
                <th className="py-2 px-2 border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any, idx: number) => (
                <React.Fragment key={u.SerialNo}>
                  <tr
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => handleExpand(idx)}
                  >
                    <td className="py-2 px-2 border-b">{u.SerialNo}</td>
                    <td className="py-2 px-2 border-b">{u.Username}</td>
                    <td className="py-2 px-2 border-b">{u.SpUsername}</td>
                    <td className="py-2 px-2 border-b">{u.PlUsername}</td>
                    <td className="py-2 px-2 border-b">{u.Name}</td>
                    <td className="py-2 px-2 border-b">{u.PhoneNo}</td>
                    <td className="py-2 px-2 border-b">{u.Email}</td>
                    <td className="py-2 px-2 border-b">{u.Gender}</td>
                    <td className="py-2 px-2 border-b">
                      {u.DOB ? new Date(u.DOB).toLocaleDateString() : ""}
                    </td>
                    <td className="py-2 px-2 border-b">{u.TW}</td>
                    <td className="py-2 px-2 border-b">{u.Package}</td>
                    <td className="py-2 px-2 border-b">
                      <Button
                        text="Action"
                        btnType="button"
                        className="w-fit px-2 bg-blue-500 text-white rounded-md border border-customBlue"
                        onClick={e => {
                          e.stopPropagation();
                          handleAction(u);
                        }}
                      />
                    </td>
                  </tr>
                  {expandedRow === idx && (
                    <tr>
                      <td colSpan={12} className="bg-gray-50 border-b px-4 py-2">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                          {Object.entries(u)
                            .filter(
                              ([key]) =>
                                ![
                                  "SerialNo",
                                  "Username",
                                  "SpUsername",
                                  "PlUsername",
                                  "Name",
                                  "PhoneNo",
                                  "Email",
                                  "Gender",
                                  "DOB",
                                  "TW",
                                  "Package",
                                ].includes(key)
                            )
                            .map(([key, value]) => (
                              <div key={key}>
                                <span className="font-semibold">{key}:</span>{" "}
                                <span>{String(value ?? "-")}</span>
                              </div>
                            ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <Button
              text="Prev"
              btnType="button"
              className="px-3 py-1 bg-gray-200 text-black rounded"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            />
            <span>
              Page {page} of {totalPages}
            </span>
            <Button
              text="Next"
              btnType="button"
              className="px-3 py-1 bg-gray-200 text-black rounded"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            />
          </div>
        </>
      )}
    </div>
  );
}