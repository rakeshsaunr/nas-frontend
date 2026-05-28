// =====================================
// src/components/pages/dashboard/CallEntryForm.jsx
// =====================================

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // For navigation

// --- Utility function ---
function formatTime24to12(time24) {
  if (!time24) return "";
  const parts = time24.split(":");
  const hour = parts[0];
  const min = parts[1] ?? "00";
  let h = parseInt(hour, 10);
  const m = min;
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m.padStart(2, "0")} ${ampm}`;
}

const API = "http://localhost:5000/api/v1/call-entry-form";

const CallEntryForm = () => {
  // =====================================
  // STATES
  // =====================================

  const [form, setForm] = useState({
    callDate: new Date().toISOString().split("T")[0],
    callTime: "",
    customer: "",
    customerType: "",
    endUser: "",
    department: "",
    callLoggedBy: "",
    warrantyInformation: "",
    callType: "",
    chargeAmount: 0,
    natureOfCall: "",
    instrument: "",
    problemDetails: "",
    preferredDate: "",
    preferredTimings: "",
    callAttempt: 1,
    callUrgency: "",
    callNotedBy: "",
    // New field for attachment (file upload)
    attachment: null,
  });

  // File upload state (keep only the File object, not string data)
  const [attachment, setAttachment] = useState(null);

  // Advanced time picker fields state
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [timingError, setTimingError] = useState(""); // For validation display

  // showForm replaces modal logic
  const [showForm, setShowForm] = useState(false);

  // CRUD States
  const [callEntries, setCallEntries] = useState([]);
  const [editId, setEditId] = useState(null);

  // =====================================
  // DROPDOWN DATA
  // =====================================

  const [customers, setCustomers] = useState([]);
  const [customerTypes, setCustomerTypes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [callTypes, setCallTypes] = useState([]);
  const [urgencies, setUrgencies] = useState([]);
  const [problems, setProblems] = useState([]);

  const navigate = useNavigate();

  // =====================================
  // FETCH DATA ON MOUNT USING useEffect
  // =====================================

  const fetchMasters = async () => {
    try {
      const [
        customerRes,
        customerTypeRes,
        departmentRes,
        callTypeRes,
        urgencyRes,
        problemRes,
      ] = await Promise.all([
        axios.get("http://localhost:5000/api/v1/customer-master"),
        axios.get("http://localhost:5000/api/v1/customer-type-master"),
        axios.get("http://localhost:5000/api/v1/department"),
        axios.get("http://localhost:5000/api/v1/call-master"),
        axios.get("http://localhost:5000/api/v1/call-urgency"),
        axios.get("http://localhost:5000/api/v1/problem"),
      ]);

      setCustomers(
        Array.isArray(customerRes.data)
          ? customerRes.data
          : customerRes.data.data || []
      );

      setCustomerTypes(
        Array.isArray(customerTypeRes.data)
          ? customerTypeRes.data
          : customerTypeRes.data.data || []
      );

      setDepartments(
        Array.isArray(departmentRes.data)
          ? departmentRes.data
          : departmentRes.data.data || []
      );

      setCallTypes(
        Array.isArray(callTypeRes.data)
          ? callTypeRes.data
          : callTypeRes.data.data || []
      );

      setUrgencies(
        Array.isArray(urgencyRes.data)
          ? urgencyRes.data
          : urgencyRes.data.data || []
      );

      setProblems(
        Array.isArray(problemRes.data)
          ? problemRes.data
          : problemRes.data.data || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  // CRUD Fetch all call entries
  const fetchCallEntries = async () => {
    try {
      const res = await axios.get(API);
      setCallEntries(
        Array.isArray(res.data)
          ? res.data
          : res.data.data || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMasters();
    fetchCallEntries();
  }, []);

  // =====================================
  // ADVANCED PREFERRED TIMINGS HANDLING
  // =====================================

  useEffect(() => {
    if (form.preferredTimings && form.preferredTimings.includes("-")) {
      // placeholder/reserved for possible sync logic
    }
    // eslint-disable-next-line
  }, [form.preferredTimings]);

  function handleTimingsChange(type, value) {
    setTimingError("");
    let newStart = type === "start" ? value : startTime;
    let newEnd = type === "end" ? value : endTime;
    setStartTime(newStart);
    setEndTime(newEnd);

    if (newStart && newEnd) {
      if (newEnd <= newStart) {
        setTimingError("End Time must be after Start Time");
        setForm((f) => ({ ...f, preferredTimings: "" }));
        return;
      }
      const pretty = `${formatTime24to12(newStart)} - ${formatTime24to12(
        newEnd
      )}`;
      setForm((f) => ({ ...f, preferredTimings: pretty }));
    } else {
      setForm((f) => ({ ...f, preferredTimings: "" }));
    }
  }

  // Reset form when showForm becomes false (form is closed)
  useEffect(() => {
    if (!showForm) {
      setStartTime("");
      setEndTime("");
      setTimingError("");
      setAttachment(null);
      setForm((form) => ({ ...form, preferredTimings: "" }));
      setEditId(null);
    }
  }, [showForm]);

  // =====================================
  // HANDLE CHANGE for form AND file attachment
  // =====================================

  const handleChange = (e) => {
    if (e.target.type === "file" && e.target.name === "attachment") {
      // File change
      setAttachment(e.target.files[0]);
    } else {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    }
  };

  // =====================================
  // SUBMIT (CREATE / UPDATE) -- with attachment support (FormData)
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!startTime || !endTime) {
      setTimingError("Please select valid start and end time.");
      return;
    }

    try {
      const cleanedData = {
        ...form,
        endUser: form.endUser || null,
        department: form.department || null,
        natureOfCall: form.natureOfCall || null,
        instrument: form.instrument || null,
        problemDetails: form.problemDetails || null,
        callUrgency: form.callUrgency || null,
      };

      // Attachment handling: build FormData if file present
      if (attachment) {
        const submitData = new FormData();
        Object.keys(cleanedData).forEach((key) => {
          if (
            cleanedData[key] !== "" &&
            cleanedData[key] !== null &&
            cleanedData[key] !== undefined
          ) {
            submitData.append(key, cleanedData[key]);
          }
        });
        submitData.append("attachment", attachment);

        if (editId) {
          await axios.put(`${API}/${editId}`, submitData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          alert("Call Entry Updated Successfully");
        } else {
          await axios.post(API, submitData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          alert("Call Entry Created Successfully");
        }
      } else {
        // No file, send as JSON
        if (editId) {
          await axios.put(`${API}/${editId}`, cleanedData);
          alert("Call Entry Updated Successfully");
        } else {
          await axios.post(API, cleanedData);
          alert("Call Entry Created Successfully");
        }
      }

      fetchCallEntries();

      setEditId(null);
      setStartTime("");
      setEndTime("");
      setTimingError("");
      setAttachment(null);

      setForm({
        callDate: new Date().toISOString().split("T")[0],
        callTime: "",
        customer: "",
        customerType: "",
        endUser: "",
        department: "",
        callLoggedBy: "",
        warrantyInformation: "",
        callType: "",
        chargeAmount: 0,
        natureOfCall: "",
        instrument: "",
        problemDetails: "",
        preferredDate: "",
        preferredTimings: "",
        callAttempt: 1,
        callUrgency: "",
        callNotedBy: "",
        attachment: null,
      });

      setShowForm(false);
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Failed to save call entry");
    }
  };

  // =====================================
  // EDIT HANDLER with attachment
  // =====================================
  const handleEdit = (item) => {
    setEditId(item._id);

    setForm({
      callDate: item.callDate?.split("T")[0] || "",
      callTime: item.callTime || "",
      customer: item.customer?._id || "",
      customerType: item.customerType?._id || "",
      endUser: item.endUser?._id || "",
      department: item.department?._id || "",
      callLoggedBy: item.callLoggedBy || "",
      warrantyInformation: item.warrantyInformation || "",
      callType: item.callType?._id || "",
      chargeAmount: item.chargeAmount || 0,
      natureOfCall: item.natureOfCall?._id || "",
      instrument: item.instrument?._id || "",
      problemDetails: item.problemDetails?._id || "",
      preferredDate: item.preferredDate?.split("T")[0] || "",
      preferredTimings: item.preferredTimings || "",
      callAttempt: item.callAttempt || 1,
      callUrgency: item.callUrgency?._id || "",
      callNotedBy: item.callNotedBy || "",
      // attachment: null (do not populate; only used for upload)
    });

    setAttachment(null);

    // Preferred timings edit support: parse formatted string
    if (item.preferredTimings && item.preferredTimings.includes("-")) {
      const [from, to] = item.preferredTimings.split("-").map((s) => s.trim());
      const parseTo24 = (str) => {
        if (!str) return "";
        const [hm, ampm] = str.split(" ");
        if (!hm || !ampm) return "";
        let [h, m] = hm.split(":");
        h = parseInt(h, 10);
        if (ampm.toLowerCase() === "pm" && h !== 12) h += 12;
        if (ampm.toLowerCase() === "am" && h === 12) h = 0;
        return `${String(h).padStart(2, "0")}:${m.padStart(2, "0")}`;
      };
      setStartTime(parseTo24(from));
      setEndTime(parseTo24(to));
    } else {
      setStartTime("");
      setEndTime("");
    }

    setShowForm(true);
  };

  // =====================================
  // DELETE HANDLER
  // =====================================

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this call entry?"
      )
    ) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchCallEntries();
      alert("Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  // =====================================
  // RENDER
  // =====================================
  return (
    <div>
      {/* Button Row: Add Call Entry & Calls Assigning Form Button */}
      <div className="flex justify-end mb-4 gap-2">
        {/* Add Call Entry Button */}
        <button
          onClick={() => {
            setEditId(null);
            setForm({
              callDate: new Date().toISOString().split("T")[0],
              callTime: "",
              customer: "",
              customerType: "",
              endUser: "",
              department: "",
              callLoggedBy: "",
              warrantyInformation: "",
              callType: "",
              chargeAmount: 0,
              natureOfCall: "",
              instrument: "",
              problemDetails: "",
              preferredDate: "",
              preferredTimings: "",
              callAttempt: 1,
              callUrgency: "",
              callNotedBy: "",
              attachment: null,
            });
            setStartTime("");
            setEndTime("");
            setTimingError("");
            setAttachment(null);
            setShowForm(true);
          }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-xl shadow transition"
        >
          Add Call Entry
        </button>
        {/* Calls Assigning Form Button */}
        <button
          onClick={() => {
            navigate("/dashboard/calls-assigning-form");
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-xl shadow transition"
          type="button"
        >
          Calls Assigning Form
        </button>
      </div>

      {/* Form rendered as card on the page, not modal */}
      {showForm && (
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl mx-auto my-4 p-0 relative flex flex-col overflow-hidden transition-all duration-300" style={{ boxShadow: "0 10px 32px 0 rgb(0 0 0 / 0.15)" }}>
          {/* Close Button */}
          <button
            onClick={() => setShowForm(false)}
            className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-red-500 transition"
            aria-label="Close"
            type="button"
          >
            ×
          </button>
          {/* Header */}
          <div className="px-6 pt-6 pb-0 border-b border-gray-100 flex flex-col gap-2">
            <h1 className="text-3xl font-bold">Call Entry Form</h1>
            <p className="text-gray-500">Service Call Management</p>
          </div>
          {/* Form - scrollable */}
          <div className="overflow-y-auto p-6 flex-1">
            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-5"
            >
              {/* CALL DATE */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Date
                </label>
                <input
                  type="date"
                  name="callDate"
                  value={form.callDate}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* CALL TIME */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Time
                </label>
                <input
                  type="time"
                  name="callTime"
                  value={form.callTime}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
                {form.callTime && (
                  <p className="text-sm text-green-600 mt-1">
                    {formatTime24to12(form.callTime)}
                  </p>
                )}
              </div>

              {/* CUSTOMER */}
              <div>
                <label className="block mb-2 font-medium">
                  Customer
                </label>
                <select
                  name="customer"
                  value={form.customer}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                  required
                >
                  <option value="">
                    Select Customer
                  </option>
                  {customers.map((item) => {
                    const label =
                      item.customerName ||
                      item.name ||
                      item.customer ||
                      item.title ||
                      `Customer (${item._id || "?"})`;

                    return (
                      <option
                        key={item._id || item.id || item.value || label}
                        value={item._id || item.id || item.value || label}
                      >
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* CUSTOMER TYPE */}
              <div>
                <label className="block mb-2 font-medium">
                  Customer Type
                </label>
                <select
                  name="customerType"
                  value={form.customerType}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                  required
                >
                  <option value="">
                    Select Type
                  </option>
                  {customerTypes.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.customerTypeName}
                    </option>
                  ))}
                </select>
              </div>

              {/* DEPARTMENT */}
              <div>
                <label className="block mb-2 font-medium">
                  Department
                </label>
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                >
                  <option value="">
                    Select Department
                  </option>
                  {departments.map((item) => {
                    const label =
                      item.departmentName ||
                      item.name ||
                      item.department ||
                      item.title ||
                      `Department (${item._id || "?"})`;
                    return (
                      <option
                        key={item._id || item.id || item.value || label}
                        value={item._id || item.id || item.value || label}
                      >
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* CALL TYPE */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Type
                </label>
                <select
                  name="callType"
                  value={form.callType}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                  required
                >
                  <option value="">
                    Select Call Type
                  </option>
                  {callTypes.map((item) => {
                    const label =
                      item.callTypeName ||
                      item.name ||
                      item.callType ||
                      item.title ||
                      `Call Type (${item._id || "?"})`;
                    return (
                      <option
                        key={item._id || item.id || item.value || label}
                        value={item._id || item.id || item.value || label}
                      >
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* CHARGE */}
              <div>
                <label className="block mb-2 font-medium">
                  Charge Amount
                </label>
                <input
                  type="number"
                  name="chargeAmount"
                  value={form.chargeAmount}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* PREFERRED DATE */}
              <div>
                <label className="block mb-2 font-medium">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* ADVANCED PREFERRED TIMINGS FIELD */}
              <div className="flex flex-col space-y-2">
                <label className="block font-medium mb-1">
                  Preferred Timings <span className="text-red-600">*</span>
                </label>
                <div className="flex items-center gap-3 w-full">
                  <div className="flex flex-col w-1/2">
                    <span className="text-xs text-gray-500 mb-1">Start Time</span>
                    <input
                      type="time"
                      value={startTime}
                      onChange={e => handleTimingsChange("start", e.target.value)}
                      className="border rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-200 transition"
                      required
                    />
                  </div>
                  <span className="text-lg font-semibold text-gray-400 select-none">—</span>
                  <div className="flex flex-col w-1/2">
                    <span className="text-xs text-gray-500 mb-1">End Time</span>
                    <input
                      type="time"
                      value={endTime}
                      onChange={e => handleTimingsChange("end", e.target.value)}
                      className="border rounded-xl p-3 rounded-xl w-full focus:ring-2 focus:ring-indigo-200 transition"
                      required
                      min={startTime || undefined}
                    />
                  </div>
                </div>
                {form.preferredTimings && !timingError && (
                  <div className="text-green-600 text-sm mt-1 italic">
                    {form.preferredTimings}
                  </div>
                )}
                {timingError && (
                  <div className="text-red-600 text-sm mt-1">
                    {timingError}
                  </div>
                )}
              </div>

              {/* CALL ATTEMPT */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Attempt
                </label>
                <input
                  type="number"
                  name="callAttempt"
                  value={form.callAttempt}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* CALL URGENCY */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Urgency
                </label>
                <select
                  name="callUrgency"
                  value={form.callUrgency}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                >
                  <option value="">
                    Select Urgency
                  </option>
                  {urgencies.map((item) => (
                    <option key={item._id} value={item._id}>
                      {
                        item.urgencyType ||
                        item.urgencyLevel ||
                        item.name ||
                        item.title ||
                        "Urgency"
                      }
                    </option>
                  ))}
                </select>
              </div>

              {/* CALL LOGGED BY */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Logged By
                </label>
                <input
                  type="text"
                  name="callLoggedBy"
                  value={form.callLoggedBy}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* CALL NOTED BY */}
              <div>
                <label className="block mb-2 font-medium">
                  Call Noted By
                </label>
                <input
                  type="text"
                  name="callNotedBy"
                  value={form.callNotedBy}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>

              {/* WARRANTY */}
              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">
                  Warranty Information
                </label>
                <textarea
                  name="warrantyInformation"
                  value={form.warrantyInformation}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                  rows={3}
                />
              </div>

              {/* PROBLEM DETAILS DROPDOWN */}
              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">
                  Problem Details
                </label>
                <select
                  name="problemDetails"
                  value={form.problemDetails}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                >
                  <option value="">Select Problem</option>
                  {problems.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.problemName}
                    </option>
                  ))}
                </select>
              </div>

              {/* ATTACHMENT INPUT */}
              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">
                  Attachment (Image or File)
                </label>
                <input
                  type="file"
                  name="attachment"
                  accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx"
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
                {attachment && (
                  <p className="text-sm text-blue-600 mt-1">
                    Selected: {attachment.name}
                  </p>
                )}
              </div>

              {/* BUTTON */}
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl transition disabled:opacity-40 disabled:cursor-not-allowed"
                  disabled={
                    !startTime ||
                    !endTime ||
                    !!timingError ||
                    endTime <= startTime
                  }
                >
                  {editId ? "Update Call Entry" : "Save Call Entry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CRUD TABLE */}
      <div className="bg-white rounded-2xl shadow p-6 mt-6 overflow-x-auto">
        <h2 className="text-2xl font-bold mb-4">
          Call Entry List
        </h2>
        <table className="w-full min-w-max border-collapse">
          <thead>
            <tr className="bg-gray-100">

              <th className="p-3 text-left">Call No</th>
              <th className="p-3 text-left">Call Date</th>
              <th className="p-3 text-left">Call Time</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Customer Type</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Call Type</th>
              <th className="p-3 text-left">Problem</th>
              <th className="p-3 text-left">Urgency</th>
              <th className="p-3 text-left">Charge Amount</th>
              <th className="p-3 text-left">Preferred Date</th>
              <th className="p-3 text-left">Preferred Timings</th>
              <th className="p-3 text-left">Call Attempt</th>
              <th className="p-3 text-left">Call Logged By</th>
              <th className="p-3 text-left">Call Noted By</th>
              <th className="p-3 text-left">Warranty Information</th>
              <th className="p-3 text-left">Attachment</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {callEntries.map((item) => (
              <tr
                key={item._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-3">
                  {item.callNo}
                </td>
                <td className="p-3">
                  {item.callDate
                    ? new Date(item.callDate).toLocaleDateString()
                    : "-"}
                </td>
                <td className="p-3">
                  {
                    item.callTime
                      ? formatTime24to12(item.callTime)
                      : "-"
                  }
                </td>
                <td className="p-3">
                  {
                    item.customer?.customerName ||
                    item.customer?.name ||
                    item.customer?.customer ||
                    item.customer?.title ||
                    "-"
                  }
                </td>
                <td className="p-3">
                  {
                    item.customerType?.customerTypeName ||
                    item.customerType?.name ||
                    item.customerType?.title ||
                    "-"
                  }
                </td>
                <td className="p-3">
                  {item.department?.departmentName || "-"}
                </td>
                <td className="p-3">
                  {item.callType?.callType || "-"}
                </td>
                <td className="p-3">
                  {item.problemDetails?.problemName || "-"}
                </td>
                <td className="p-3">
                  {
                    item.callUrgency?.urgencyType ||
                    item.callUrgency?.urgencyLevel ||
                    item.callUrgency?.name ||
                    item.callUrgency?.title ||
                    "-"
                  }
                </td>
                <td className="p-3">
                  ₹{item.chargeAmount || 0}
                </td>
                <td className="p-3">
                  {item.preferredDate
                    ? new Date(item.preferredDate).toLocaleDateString()
                    : "-"}
                </td>
                <td className="p-3">
                  {item.preferredTimings || "-"}
                </td>
                <td className="p-3">
                  {item.callAttempt || "-"}
                </td>
                <td className="p-3">
                  {item.callLoggedBy || "-"}
                </td>
                <td className="p-3">
                  {item.callNotedBy || "-"}
                </td>
                <td className="p-3 max-w-xs break-words">
                  {item.warrantyInformation || "-"}
                </td>
                {/* ATTACHMENT CELL */}
                <td className="p-3">
                  {item.attachment?.url ? (
                    /\.(jpg|jpeg|png|gif|webp)$/i.test(item.attachment.url) ? (
                      <img
                        src={item.attachment.url}
                        alt="Attachment"
                        className="w-16 h-16 object-cover rounded"
                      />
                    ) : (
                      <a
                        href={item.attachment.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        Download
                      </a>
                    )
                  ) : (
                    "-"
                  )}
                </td>
                <td className="p-3 flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CallEntryForm;