import { useEffect, useState, useMemo } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/v1/gallery";

function slugifyEndpoint(raw) {
  return raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
}

function routePathFromEndpoint(raw) {
  const endpoint = slugifyEndpoint(raw);
  return `/service/installation-services/industrial/${endpoint}`;
}

const emptyFormData = {
  title: "",
  subtitle: "",
  description: "",
  endpoint: "",
  category: "INSTALLATION",
};

const Gallery = () => {
  const [galleries, setGalleries] = useState([]);
  const [formData, setFormData] = useState(emptyFormData);
  const [images, setImages] = useState([]);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editId, setEditId] = useState(null);

  // Added for filtering and sorting
  const [filterText, setFilterText] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc"); // or 'asc'

  // Derive slug and routePath dynamically
  const slug = useMemo(() => slugifyEndpoint(formData.endpoint), [formData.endpoint]);
  const routePath = useMemo(() => routePathFromEndpoint(formData.endpoint), [formData.endpoint]);

  // GET
  const fetchGalleries = async () => {
    try {
      const res = await axios.get(API);
      setGalleries(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchGalleries();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE FILES
  const handleFiles = (e) => {
    setImages(e.target.files);
  };

  // Filter logic for search/filter UI
  const handleFilterTextChange = (e) => {
    setFilterText(e.target.value);
  };
  const handleFilterCategoryChange = (e) => {
    setFilterCategory(e.target.value);
  };

  // Sorting logic for sort UI
  const handleSortByChange = (e) => {
    setSortBy(e.target.value);
  };
  const handleSortOrderToggle = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  // Filtering and sorting computation
  const filteredAndSortedGalleries = useMemo(() => {
    let filtered = galleries;
    if (filterCategory !== "ALL") {
      filtered = filtered.filter((g) => g.category === filterCategory);
    }
    if (filterText.trim()) {
      filtered = filtered.filter(
        (g) =>
          (g.title && g.title.toLowerCase().includes(filterText.toLowerCase())) ||
          (g.subtitle && g.subtitle.toLowerCase().includes(filterText.toLowerCase())) ||
          (g.description && g.description.toLowerCase().includes(filterText.toLowerCase()))
      );
    }

    // Allow to sort by title, createdAt (default), category
    let sorted = [...filtered];
    sorted.sort((a, b) => {
      let valA, valB;
      if (sortBy === "title") {
        valA = a.title?.toLowerCase() || "";
        valB = b.title?.toLowerCase() || "";
      } else if (sortBy === "category") {
        valA = a.category?.toLowerCase() || "";
        valB = b.category?.toLowerCase() || "";
      } else {
        // fallback to createdAt
        valA = new Date(a.createdAt);
        valB = new Date(b.createdAt);
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [galleries, filterCategory, filterText, sortBy, sortOrder]);

  // handle add/edit modal open
  const openAddModal = () => {
    setFormData(emptyFormData);
    setImages([]);
    setEditId(null);
    setShowFormModal(true);
  };

  const openEditModal = (gallery) => {
    setFormData({
      title: gallery.title || "",
      subtitle: gallery.subtitle || "",
      description: gallery.description || "",
      endpoint: gallery.slug ? gallery.slug.replace(/-/g, " ") : "",
      category: gallery.category || "INSTALLATION",
    });
    setImages([]);
    setEditId(gallery._id);
    setShowFormModal(true);
  };

  // CREATE/UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpointStr = slugifyEndpoint(formData.endpoint);
      const data = new FormData();
      data.append("title", formData.title);
      data.append("subtitle", formData.subtitle);
      data.append("description", formData.description);
      data.append("slug", endpointStr);
      data.append("routePath", `/service/installation-services/industrial/${endpointStr}`);
      data.append("category", formData.category);

      for (let i = 0; i < images.length; i++) {
        data.append("images", images[i]);
      }

      if (editId) {
        await axios.put(`${API}/${editId}`, data);
        alert("Gallery Updated");
      } else {
        await axios.post(API, data);
        alert("Gallery Created");
      }
      // Refresh
      fetchGalleries();
      setFormData(emptyFormData);
      setImages([]);
      setShowFormModal(false);
      setEditId(null);
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const deleteGallery = async (id) => {
    if (!window.confirm("Delete Gallery?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchGalleries();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      {/* Modal for Form */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl relative animate-fade-in">
            <button
              type="button"
              onClick={() => {
                setShowFormModal(false);
                setEditId(null);
                setFormData(emptyFormData);
                setImages([]);
              }}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-600 text-2xl p-1 rounded transition"
              aria-label="Close modal"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold text-red-700 mb-4">
              {editId ? "Edit Gallery Item" : "Add Gallery Item"}
            </h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <label className="font-medium text-gray-700">
                  Title<span className="text-red-500">*</span>
                  <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </label>
                <label className="font-medium text-gray-700">
                  Subtitle
                  <input
                    type="text"
                    name="subtitle"
                    placeholder="Subtitle"
                    value={formData.subtitle}
                    onChange={handleChange}
                    className="mt-1 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </label>
                <label className="font-medium text-gray-700">
                  Endpoint<span className="text-red-500">*</span>
                  <input
                    type="text"
                    name="endpoint"
                    placeholder="camera"
                    value={formData.endpoint}
                    onChange={handleChange}
                    required
                    className="mt-1 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                  <span className="text-xs text-gray-500 mt-1 block">
                    Enter only endpoint name (camera, networking, intercom etc.)
                  </span>
                  {formData.endpoint && (
                    <div className="text-xs text-gray-500 mt-2 p-2 bg-gray-50 rounded border border-dashed border-gray-200">
                      <div>
                        <span className="font-semibold text-gray-700">Generated slug: </span>
                        <span className="font-mono">{slug}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Generated routePath: </span>
                        <span className="font-mono">{routePath}</span>
                      </div>
                    </div>
                  )}
                </label>
              </div>
              <div className="flex flex-col gap-4">
                <label className="font-medium text-gray-700">
                  Description
                  <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="mt-1 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                  />
                </label>
                <label className="font-medium text-gray-700">
                  Category
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="mt-1 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    <option value="INSTALLATION">INSTALLATION</option>
                    <option value="AMC">AMC</option>
                    <option value="NETWORKING">NETWORKING</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </label>
                <label className="block font-medium text-gray-700">
                  Upload Images
                  <input
                    type="file"
                    multiple
                    onChange={handleFiles}
                    className="mt-1 block w-full text-sm text-gray-700 bg-white border border-gray-300 rounded cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                  />
                </label>
              </div>
              <div className="md:col-span-2 flex justify-end items-center">
                <button
                  type="submit"
                  className="px-6 py-2 bg-red-600 text-white font-semibold rounded hover:bg-red-700 shadow transition mt-2"
                >
                  {editId ? "Update Gallery" : "Save Gallery"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-700">Gallery Management</h2>
        <button
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold shadow transition"
          onClick={openAddModal}
        >
          + Add Gallery
        </button>
      </div>

      {/* --- Filter and Sort Controls --- */}
      <div className="flex flex-wrap gap-4 mb-4 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Search</label>
          <input
            type="text"
            value={filterText}
            onChange={handleFilterTextChange}
            placeholder="Search title, subtitle, desc..."
            className="p-2 border border-gray-300 rounded w-52 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
          <select
            value={filterCategory}
            onChange={handleFilterCategoryChange}
            className="p-2 border border-gray-300 rounded w-40 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <option value="ALL">All</option>
            <option value="INSTALLATION">INSTALLATION</option>
            <option value="AMC">AMC</option>
            <option value="NETWORKING">NETWORKING</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
            <option value="OTHER">OTHER</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={handleSortByChange}
            className="p-2 border border-gray-300 rounded w-32 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <option value="createdAt">Newest</option>
            <option value="title">Title</option>
            <option value="category">Category</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">&nbsp;</label>
          <button
            type="button"
            className="px-3 py-2 bg-slate-100 border text-slate-600 rounded hover:bg-slate-200 transition"
            onClick={handleSortOrderToggle}
            aria-label="Toggle sort order"
            title="Toggle sort order"
          >
            {sortOrder === "desc" ? "↓ Desc" : "↑ Asc"}
          </button>
        </div>
      </div>
      {/* --- End Filter and Sort Controls --- */}

      <h2 className="text-2xl font-bold text-slate-700 mb-4">Gallery List</h2>

      {/* Gallery List Table */}
      <div className="overflow-x-auto rounded shadow">
        <table className="min-w-full bg-white border border-collapse border-slate-200">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">#</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Title</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Subtitle</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Description</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Category</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Images</th>
              <th className="px-3 py-2 text-left text-sm font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedGalleries.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center text-gray-400 py-10">
                  No gallery entries found.
                </td>
              </tr>
            )}
            {filteredAndSortedGalleries.map((gallery, idx) => (
              <tr key={gallery._id} className="border-b hover:bg-slate-50">
                <td className="px-3 py-2 text-sm text-slate-600">{idx + 1}</td>
                <td className="px-3 py-2 text-sm font-semibold text-red-700">{gallery.title}</td>
                <td className="px-3 py-2 text-sm text-slate-600">{gallery.subtitle}</td>
                <td className="px-3 py-2 text-sm text-slate-600 !whitespace-normal max-w-xs">
                  {gallery.description}
                </td>
                <td className="px-3 py-2 text-sm text-slate-600">{gallery.category}</td>
                <td className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    {gallery.images?.length > 0 ? (
                      gallery.images.map((img, i) => (
                        <img
                          key={i}
                          src={img.image?.url}
                          alt=""
                          loading="lazy"
                          className="rounded w-16 h-16 object-contain fill object-center"
                        />
                      ))
                    ) : (
                      <span className="text-xs text-gray-400">No Images</span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-2 space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => openEditModal(gallery)}
                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded shadow transition text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteGallery(gallery._id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded shadow transition text-xs font-semibold"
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

export default Gallery;