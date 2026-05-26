import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  RefreshCw,
  Edit,
  Trash2,
  X,
} from "lucide-react";

// Popup/modal CSS (simple implementation)
const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.6)",
    zIndex: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    background: "white",
    borderRadius: "1rem",
    padding: "2rem",
    width: "90vw",
    maxWidth: "750px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
    maxHeight: "90vh",
    overflowY: "auto",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "1rem",
    right: "1rem",
    fontSize: "1.5rem",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#333",
  },
};

const API = "http://localhost:5000/api/v1/call-entry-form";
const CUSTOMER_API = "http://localhost:5000/api/v1/customer-master";
const CUSTOMER_TYPE_API = "http://localhost:5000/api/v1/customer-type-master";
const CALLTYPE_API = "http://localhost:5000/api/v1/call-master";
const DEPARTMENT_API = "http://localhost:5000/api/v1/department";
const ENDUSER_API = "http://localhost:5000/api/v1/end-user-master";
const NATURE_API = "http://localhost:5000/api/v1/call-nature-master";
const INSTRUMENT_API = "http://localhost:5000/api/v1/instrument-master";
const PROBLEM_API = "http://localhost:5000/api/v1/problem";
const URGENCY_API = "http://localhost:5000/api/v1/call-urgency";

// Proper initial form reflecting backend, removing preferredDate & preferredTimings
const initialForm = {
  callDate: "",
  callTime: "",
  customer: "",
  customerType: "",
  department: "",
  endUser: "",
  callType: "",
  callNature: "",
  instrument: "",
  problem: "",
  callUrgency: "",
  callLoggedBy: "",
  warrantyInformation: "",
  callAttempt: 1,
  // preferredDate: "",
  // preferredTimings: "",
  callNotedBy: "",
};

export default function CallEntryForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [customerTypes, setCustomerTypes] = useState([]);
  const [callTypes, setCallTypes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [endUsers, setEndUsers] = useState([]);
  const [natures, setNatures] = useState([]);
  const [instruments, setInstruments] = useState([]);
  const [problems, setProblems] = useState([]);
  const [urgencies, setUrgencies] = useState([]);
  const [filteredUrgencies, setFilteredUrgencies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // === HANDLE FIELD CHANGES ===
  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "callAttempt") {
      value = value.replace(/[^\d]/g, "");
      value = value === "" ? "" : Math.max(1, parseInt(value, 10));
    }
    setForm({
      ...form,
      [name]: value,
    });

    if (name === "callUrgency") {
      if (value) {
        const matched = urgencies.filter(
          (item) => item._id === value || item.urgencyLevel === value
        );
        setFilteredUrgencies(matched);
      } else {
        setFilteredUrgencies(urgencies);
      }
    }
  };

  // === FETCH CALL ENTRIES ===
  const fetchCallEntries = async () => {
    try {
      setRefreshing(true);
      const res = await axios.get(API);
      if (res?.data?.success) {
        setData(res.data.data || []);
      } else {
        setData([]);
      }
    } catch (error) {
      setData([]);
      console.log("Error fetching call entries:", error);
    } finally {
      setRefreshing(false);
    }
  };

  // === FETCH MASTERS ===
  const fetchMasters = async () => {
    try {
      const [
        customerRes,
        customerTypeRes,
        callTypeRes,
        departmentRes,
        endUserRes,
        natureRes,
        instrumentRes,
        problemRes,
        urgencyRes,
      ] = await Promise.all([
        axios.get(CUSTOMER_API),
        axios.get(CUSTOMER_TYPE_API),
        axios.get(CALLTYPE_API),
        axios.get(DEPARTMENT_API),
        axios.get(ENDUSER_API),
        axios.get(NATURE_API),
        axios.get(INSTRUMENT_API),
        axios.get(PROBLEM_API),
        axios.get(URGENCY_API),
      ]);
      setCustomers(customerRes.data.data || []);
      setCustomerTypes(customerTypeRes.data.data || []);
      setCallTypes(callTypeRes.data.data || []);
      setDepartments(departmentRes.data.data || []);
      setEndUsers(endUserRes.data.data || []);
      setNatures(natureRes.data.data || []);
      setInstruments(instrumentRes.data.data || []);
      setProblems(problemRes.data.data || []);
      setUrgencies(urgencyRes.data.data || []);
      setFilteredUrgencies(urgencyRes.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // Helper for ISO: join date and time ("YYYY-MM-DD", "HH:mm") -> ISO string
  const getCombinedISODateTime = (date, time) => {
    if (!date) return "";
    const t = time || "00:00";
    return `${date}T${t}:00.000Z`;
  };

  // === CREATE or UPDATE ENTRY ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let payload = {
        // Backend expects proper schema naming
        callDate: "",
        callTime: form.callTime || "",
        customer: form.customer,
        customerType: form.customerType,
        department: form.department,
        endUser: form.endUser,
        callType: form.callType,
        natureOfCall: form.callNature, // match backend
        instrument: form.instrument,
        problemDetails: form.problem,  // match backend
        callUrgency: form.callUrgency,
        callLoggedBy: form.callLoggedBy,
        warrantyInformation: form.warrantyInformation,
        callAttempt: form.callAttempt ? Number(form.callAttempt) : 1,
        // preferredDate: form.preferredDate
        //   ? dateOnlyToISOString(form.preferredDate)
        //   : undefined,
        // preferredTimings: form.preferredTimings,
        callNotedBy: form.callNotedBy,
      };

      // Compose callDate as combined datetime
      if (form.callDate) {
        payload.callDate = getCombinedISODateTime(form.callDate, form.callTime);
      } else {
        payload.callDate = new Date().toISOString();
      }

      if (editId) {
        await axios.put(`${API}/${editId}`, payload);
        alert("Call Entry Updated Successfully");
      } else {
        await axios.post(API, payload);
        alert("Call Entry Created Successfully");
      }
      setForm(initialForm);
      setShowModal(false);
      setEditId(null);
      await fetchCallEntries();
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // === DELETE ENTRY ===
  const handleDelete = async () => {
    if (!deleteId) return;
    setLoading(true);
    try {
      await axios.delete(`${API}/${deleteId}`);
      setDeleteId(null);
      await fetchCallEntries();
      alert("Record deleted successfully.");
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Error while deleting.");
    } finally {
      setLoading(false);
    }
  };

  // === OPEN EDIT ===
  const handleEdit = (item) => {
    // callDate/Time
    let callDate = "";
    let callTime = "";
    if (item.callDate) {
      const d = new Date(item.callDate);
      if (!isNaN(d)) {
        callDate = d.toISOString().substring(0, 10);
        if (typeof item.callDate === "string" && item.callDate.length >= 16) {
          if (item.callDate.includes("T")) {
            callTime = item.callDate.split("T")[1].substring(0, 5);
          } else if (item.callDate.includes(" ")) {
            callTime = item.callDate.split(" ")[1]?.substring(0, 5) || "";
          }
        } else {
          callTime = d.toISOString().substring(11, 16);
        }
      }
    }

    setEditId(item._id || item.id);

    setForm({
      callDate,
      callTime: item.callTime || callTime || "",
      customer:
        (item.customer && typeof item.customer === "object" && item.customer._id)
          ? item.customer._id
          : typeof item.customer === "string" ? item.customer : "",
      customerType:
        (item.customerType && typeof item.customerType === "object" && item.customerType._id)
          ? item.customerType._id
          : typeof item.customerType === "string" ? item.customerType : "",
      department:
        (item.department && typeof item.department === "object" && item.department._id)
          ? item.department._id
          : typeof item.department === "string" ? item.department : "",
      endUser:
        (item.endUser && typeof item.endUser === "object" && item.endUser._id)
          ? item.endUser._id
          : typeof item.endUser === "string" ? item.endUser : "",
      callType:
        (item.callType && typeof item.callType === "object" && item.callType._id)
          ? item.callType._id
          : typeof item.callType === "string" ? item.callType : "",
      callNature:
        (item.natureOfCall && typeof item.natureOfCall === "object" && item.natureOfCall._id)
          ? item.natureOfCall._id
          : (item.callNature && typeof item.callNature === "object" && item.callNature._id)
          ? item.callNature._id
          : typeof item.callNature === "string" ? item.callNature : "",
      instrument:
        (item.instrument && typeof item.instrument === "object" && item.instrument._id)
          ? item.instrument._id
          : typeof item.instrument === "string" ? item.instrument : "",
      problem:
        (item.problemDetails && typeof item.problemDetails === "object" && item.problemDetails._id)
          ? item.problemDetails._id
          : (item.problem && typeof item.problem === "object" && item.problem._id)
          ? item.problem._id
          : typeof item.problem === "string" ? item.problem : "",
      callUrgency:
        (item.callUrgency && typeof item.callUrgency === "object" && item.callUrgency._id)
          ? item.callUrgency._id
          : typeof item.callUrgency === "string" ? item.callUrgency : "",
      callLoggedBy: item.callLoggedBy || "",
      warrantyInformation: item.warrantyInformation || "",
      callAttempt: item.callAttempt || 1,
      // preferredDate: preferredDate,
      // preferredTimings: item.preferredTimings || "",
      callNotedBy: item.callNotedBy || "",
    });
    setShowModal(true);
  };

  // === CANCEL edit or modal ===
  const handleModalClose = () => {
    setShowModal(false);
    setForm(initialForm);
    setEditId(null);
  };

  // === EFFECTS ===
  useEffect(() => {
    fetchCallEntries();
    fetchMasters();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (showModal && form.callUrgency) {
      const matched = urgencies.filter(
        (item) =>
          item._id === form.callUrgency ||
          item.urgencyLevel === form.callUrgency
      );
      setFilteredUrgencies(matched.length > 0 ? matched : urgencies);
    } else {
      setFilteredUrgencies(urgencies);
    }
    // eslint-disable-next-line
  }, [form.callUrgency, urgencies, showModal]);

  function Modal({ children, open, onClose }) {
    if (!open) return null;
    return (
      <div style={modalStyles.overlay}>
        <div style={modalStyles.content}>
          <button
            style={modalStyles.closeBtn}
            aria-label="Close"
            onClick={onClose}
            type="button"
          >
            &times;
          </button>
          {children}
        </div>
      </div>
    );
  }

  function ConfirmModal({ open, onCancel, onConfirm, loading, text }) {
    if (!open) return null;
    return (
      <div style={modalStyles.overlay}>
        <div style={{ ...modalStyles.content, maxWidth: 400 }}>
          <div className="flex flex-col items-center gap-4">
            <div className="text-xl text-red-700 font-bold">Are you sure?</div>
            <div className="text-base">{text || "This record will be deleted permanently."}</div>
            <div className="flex gap-4 mt-2">
              <button
                type="button"
                onClick={onCancel}
                className="bg-gray-200 px-3 py-2 rounded flex items-center gap-1 text-gray-700"
                disabled={loading}
              >
                <X size={16} /> Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="bg-red-600 px-3 py-2 rounded flex items-center gap-1 text-white"
                disabled={loading}
              >
                <Trash2 size={16} />
                {loading ? "Deleting..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===== TABLE FIELD RESOLVERS =====
  function getCustomerName(item) {
    return (
      item.customer?.name ||
      item.customer?.customerName ||
      (typeof item.customer === "string" ? item.customer : "") ||
      "-"
    );
  }
  function getCustomerTypeName(item) {
    return (
      item.customerType?.customerTypeName ||
      item.customerType?.name ||
      (typeof item.customerType === "string" ? item.customerType : "") ||
      "-"
    );
  }
  function getCallType(item) {
    return (
      item.callType?.callTypeName ||
      item.callType?.callType ||
      item.callType?.name ||
      (typeof item.callType === "string" ? item.callType : "") ||
      "-"
    );
  }
  function getProblemName(item) {
    return (
      item.problemDetails?.problemName ||
      (item.problem && typeof item.problem === "object" && item.problem.problemName) ||
      (typeof item.problem === "string" ? item.problem : "") ||
      "-"
    );
  }
  function getCallUrgency(item) {
    return (
      item.callUrgency?.urgencyLevel ||
      item.callUrgency?.name ||
      (typeof item.callUrgency === "string" ? item.callUrgency : "") ||
      "-"
    );
  }
  function getCallNo(item) {
    return item.callNo || "-";
  }
  function getCallDate(item) {
    if (item.callDate) {
      const d = new Date(item.callDate);
      if (!isNaN(d)) {
        const pad = n => (n < 10 ? "0" + n : n);
        const YYYY = d.getFullYear();
        const MM = pad(d.getMonth() + 1);
        const DD = pad(d.getDate());
        const hh = pad(d.getHours());
        const mm = pad(d.getMinutes());
        return `${YYYY}-${MM}-${DD} ${hh}:${mm}`;
      }
    }
    if (item.createdAt) {
      const d = new Date(item.createdAt);
      if (!isNaN(d)) {
        const pad = n => (n < 10 ? "0" + n : n);
        const YYYY = d.getFullYear();
        const MM = pad(d.getMonth() + 1);
        const DD = pad(d.getDate());
        const hh = pad(d.getHours());
        const mm = pad(d.getMinutes());
        return `${YYYY}-${MM}-${DD} ${hh}:${mm}`;
      }
    }
    return "-";
  }
  function getCallTime(item) {
    // If callTime field is set, show as "HH:mm"
    if (item.callTime) {
      return item.callTime.length > 5 ? item.callTime.substring(0, 5) : item.callTime;
    }
    if (item.callDate) {
      const d = new Date(item.callDate);
      if (!isNaN(d)) {
        const pad = n => (n < 10 ? "0" + n : n);
        const hh = pad(d.getHours());
        const mm = pad(d.getMinutes());
        return `${hh}:${mm}`;
      }
    }
    return "-";
  }
  // ===== New Resolvers =====
  function getDepartmentName(item) {
    return (
      item.department?.departmentName ||
      (typeof item.department === "string" ? item.department : "") ||
      "-"
    );
  }
  function getEndUserName(item) {
    return (
      item.endUser?.endUserName ||
      (typeof item.endUser === "string" ? item.endUser : "") ||
      "-"
    );
  }
  function getNatureName(item) {
    return (
      item.natureOfCall?.callNatureName ||
      item.callNature?.callNatureName ||
      (typeof item.callNature === "string" ? item.callNature : "") ||
      "-"
    );
  }
  function getInstrumentName(item) {
    return (
      item.instrument?.instrumentName ||
      (typeof item.instrument === "string" ? item.instrument : "") ||
      "-"
    );
  }
  function getCallLoggedBy(item) {
    return item.callLoggedBy || "-";
  }
  function getWarrantyInfo(item) {
    return item.warrantyInformation || "-";
  }
  function getCallAttempt(item) {
    return item.callAttempt || "-";
  }
  // Removed getPreferredDate and getPreferredTimings
  function getCallNotedBy(item) {
    return item.callNotedBy || "-";
  }

  // Debugging: log table data before render
  //console.log("TABLE DATA:", data);

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Call Entry Form</h2>
          <div className="flex gap-3">
            <button
              onClick={fetchCallEntries}
              disabled={refreshing}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
              type="button"
            >
              <RefreshCw
                size={18}
                className={refreshing ? "animate-spin" : ""}
              />
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
            <button
              onClick={() => {
                setShowModal(true);
                setEditId(null);
                setForm(initialForm);
              }}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg"
              type="button"
            >
              <Plus size={18} />
              New Entry
            </button>
          </div>
        </div>
      </div>

      {/* MODAL FOR CREATE/EDIT FORM */}
      <Modal open={showModal} onClose={handleModalClose}>
        <h2 className="text-2xl font-bold mb-4">
          {editId ? "Edit Call Entry" : "Call Entry Form"}
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* CALL DATE */}
          <input
            type="date"
            name="callDate"
            value={form.callDate}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />
          {/* CALL TIME */}
          <input
            type="time"
            name="callTime"
            value={form.callTime}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
          {/* CUSTOMER */}
          <select
            name="customer"
            value={form.customer}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          >
            <option value="">Select Customer</option>
            {customers.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name || item.customerName}
              </option>
            ))}
          </select>
          {/* CUSTOMER TYPE */}
          <select
            name="customerType"
            value={form.customerType}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          >
            <option value="">Select Customer Type</option>
            {customerTypes.map((item) => (
              <option key={item._id} value={item._id}>
                {item.customerTypeName || item.name || "-"}
              </option>
            ))}
          </select>
          {/* CALL TYPE */}
          <select
            name="callType"
            value={form.callType}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          >
            <option value="">Select Call Type</option>
            {callTypes.map((item) => (
              <option key={item._id} value={item._id}>
                {item.callTypeName || item.callType}
              </option>
            ))}
          </select>
          {/* DEPARTMENT */}
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Department</option>
            {departments.map((item) => (
              <option key={item._id} value={item._id}>
                {item.departmentName}
              </option>
            ))}
          </select>
          {/* END USER */}
          <select
            name="endUser"
            value={form.endUser}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select End User</option>
            {endUsers.map((item) => (
              <option key={item._id} value={item._id}>
                {item.endUserName}
              </option>
            ))}
          </select>
          {/* NATURE */}
          <select
            name="callNature"
            value={form.callNature}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Nature</option>
            {natures.map((item) => (
              <option key={item._id} value={item._id}>
                {item.callNatureName}
              </option>
            ))}
          </select>
          {/* INSTRUMENT */}
          <select
            name="instrument"
            value={form.instrument}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Instrument</option>
            {instruments.map((item) => (
              <option key={item._id} value={item._id}>
                {item.instrumentName}
              </option>
            ))}
          </select>
          {/* PROBLEM */}
          <select
            name="problem"
            value={form.problem}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Problem</option>
            {problems.map((item) => (
              <option key={item._id} value={item._id}>
                {item.problemName}
              </option>
            ))}
          </select>
          {/* URGENCY */}
          <select
            name="callUrgency"
            value={form.callUrgency}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Urgency</option>
            {(filteredUrgencies.length > 0 ? filteredUrgencies : urgencies).map(
              (item) => (
                <option key={item._id} value={item._id}>
                  {item.urgencyLevel}
                </option>
              )
            )}
          </select>
          {/* CALL LOGGED BY */}
          <input
            type="text"
            name="callLoggedBy"
            value={form.callLoggedBy}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            placeholder="Call Logged By"
          />
          {/* WARRANTY INFORMATION */}
          <input
            type="text"
            name="warrantyInformation"
            value={form.warrantyInformation}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            placeholder="Warranty Information"
          />
          {/* CALL ATTEMPT */}
          <input
            type="number"
            min={1}
            name="callAttempt"
            value={form.callAttempt}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            placeholder="Call Attempt"
          />
          {/* CALL NOTED BY */}
          <input
            type="text"
            name="callNotedBy"
            value={form.callNotedBy}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            placeholder="Call Noted By"
          />
          {/* BUTTONS */}
          <div className="flex gap-3 md:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 flex-1"
            >
              <Plus size={18} />
              {loading
                ? editId
                  ? "Updating..."
                  : "Saving..."
                : editId
                  ? "Update"
                  : "Create Call Entry"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={handleModalClose}
                disabled={loading}
                className="bg-gray-200 text-black p-3 rounded-lg flex items-center gap-2"
              >
                <X size={18} />
                Cancel
              </button>
            )}
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <ConfirmModal
        open={!!deleteId}
        loading={loading}
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
        text="Are you sure you want to delete this call entry?"
      />

      {/* TABLE */}
      <div className="bg-white mt-6 rounded-2xl shadow-lg p-6 overflow-auto">
        <h2 className="text-xl font-bold mb-4">Call Entries</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Call No</th>
              <th className="border p-2">Date/Time</th>
              <th className="border p-2">Call Time</th>
              <th className="border p-2">Customer</th>
              <th className="border p-2">Customer Type</th>
              <th className="border p-2">Call Type</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">End User</th>
              <th className="border p-2">Nature</th>
              <th className="border p-2">Instrument</th>
              <th className="border p-2">Problem</th>
              <th className="border p-2">Urgency</th>
              <th className="border p-2">Logged By</th>
              <th className="border p-2">Warranty</th>
              <th className="border p-2">Attempt</th>
              {/* Removed Preferred Date */}
              {/* Removed Preferred Timings */}
              <th className="border p-2">Noted By</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(data) && data.length > 0 ? (
              data.map((item) => (
                <tr key={item._id || item.id}>
                  <td className="border p-2">{getCallNo(item)}</td>
                  <td className="border p-2">{getCallDate(item)}</td>
                  <td className="border p-2">{getCallTime(item)}</td>
                  <td className="border p-2">{getCustomerName(item)}</td>
                  <td className="border p-2">{getCustomerTypeName(item)}</td>
                  <td className="border p-2">{getCallType(item)}</td>
                  <td className="border p-2">{getDepartmentName(item)}</td>
                  <td className="border p-2">{getEndUserName(item)}</td>
                  <td className="border p-2">{getNatureName(item)}</td>
                  <td className="border p-2">{getInstrumentName(item)}</td>
                  <td className="border p-2">{getProblemName(item)}</td>
                  <td className="border p-2">{getCallUrgency(item)}</td>
                  <td className="border p-2">{getCallLoggedBy(item)}</td>
                  <td className="border p-2">{getWarrantyInfo(item)}</td>
                  <td className="border p-2">{getCallAttempt(item)}</td>
                  {/* Removed Preferred Date and Preferred Timings from the table */}
                  <td className="border p-2">{getCallNotedBy(item)}</td>
                  <td className="border p-2 flex gap-3 items-center">
                    <button
                      type="button"
                      className="text-blue-600 flex items-center gap-1 hover:underline"
                      title="Edit"
                      onClick={() => handleEdit(item)}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      type="button"
                      className="text-red-600 flex items-center gap-1 hover:underline"
                      title="Delete"
                      onClick={() => setDeleteId(item._id || item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={16} className="text-center py-4">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}