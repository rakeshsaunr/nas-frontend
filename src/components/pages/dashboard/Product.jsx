import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

// API Endpoints
const PRODUCT_API = "http://localhost:5000/api/v1/product";
const CATEGORY_API = "http://localhost:5000/api/v1/category";

// ========== LOADING SPINNER
const Spinner = ({ size = 24 }) => (
  <svg
    className="animate-spin text-blue-600"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-30"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-80"
      fill="currentColor"
      d="M22 12a10 10 0 01-10 10V20a8 8 0 108-8h2z"
    />
  </svg>
);

// Modal
const Modal = ({ show, onClose, children, title }) => {
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [show]);
  if (!show) return null;
  return (
    <div
      className="fixed z-50 inset-0 flex items-center justify-center bg-[#10131B]/40 backdrop-blur-sm transition-all"
      aria-modal="true"
      role="dialog"
      tabIndex={-1}
    >
      <div className="relative max-w-[1200px] w-full bg-white rounded-2xl shadow-2xl border border-gray-100 p-0 flex flex-col h-[90vh] animate-fade-in">
        <div className="sticky top-0 z-10 flex items-center justify-between px-7 py-5 border-b bg-white/90 backdrop-blur rounded-t-2xl shadow-sm">
          <h3 className="text-2xl font-bold text-gray-800 truncate select-none">
            {title}
          </h3>
          <button
            data-testid="modal-close"
            className="group text-2xl p-1 transition-colors rounded hover:bg-red-50 hover:text-red-600 text-gray-400 font-bold focus:outline-none"
            aria-label="Close modal"
            onClick={onClose}
            type="button"
          >
            &times;
          </button>
        </div>
        <div className="relative flex-1 overflow-y-auto p-7 md:p-10 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-gray-100">
          {children}
        </div>
      </div>
    </div>
  );
};

// ========== CATEGORY MANAGEMENT COMPONENT ==========
const CategoryManagement = ({
  show,
  onClose,
  categories,
  fetchCategories,
  setSelectedCategoryId,
}) => {
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  // Defensive fallback for categories
  const safeCategories = Array.isArray(categories) ? categories : [];
  
  // Add new category
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      setLoading(true);
      await axios.post(CATEGORY_API, { name });
      setName("");
      await fetchCategories();
    } catch (err) {
      window.alert(
        (err?.response?.data?.error) ||
          "Error adding category."
      );
    }
    setLoading(false);
  };

  // Edit category
  const handleSaveEdit = async () => {
    if (!editName.trim()) return;
    try {
      setLoading(true);
      await axios.put(`${CATEGORY_API}/${editId}`, { name: editName });
      setEditId(null);
      setEditName("");
      await fetchCategories();
    } catch (err) {
      window.alert(
        (err?.response?.data?.error) ||
          "Error editing category."
      );
    }
    setLoading(false);
  };

  // Delete category
  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      setLoading(true);
      await axios.delete(`${CATEGORY_API}/${id}`);
      await fetchCategories();
    } catch (err) {
      window.alert(
        (err?.response?.data?.error) ||
          "Error deleting category."
      );
    }
    setLoading(false);
  };

  // Open edit
  const handleEdit = (cat) => {
    setEditId(cat?._id);
    setEditName(cat?.name || "");
  };

  // Handle cancel edit
  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  return (
    <Modal show={show} onClose={onClose} title="Category Management">
      <form
        className="flex items-center gap-3 mb-6"
        onSubmit={handleAddCategory}
      >
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Add new category"
          className="px-4 py-2 rounded-lg border border-gray-200 text-lg flex-1 focus:border-blue-500 focus:ring focus:ring-blue-100"
        />
        <button
          type="submit"
          className="px-3 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold shadow hover:from-blue-700 hover:to-cyan-700 disabled:opacity-70 text-sm"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </form>
      <div className="max-h-56 overflow-y-auto">
        {safeCategories.length === 0 ? (
          <div className="text-gray-400 italic text-center">No categories found</div>
        ) : (
          <ul className="divide-y">
            {safeCategories.map((cat) => (
              <li key={cat?._id || Math.random()} className="flex items-center justify-between py-2">
                {editId === cat?._id ? (
                  <>
                    <input
                      type="text"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      className="px-3 py-1 rounded border border-gray-200 flex-1 text-base"
                      autoFocus
                    />
                    <button
                      className="ml-2 px-2 py-1 rounded bg-blue-700 text-white font-bold text-xs"
                      onClick={handleSaveEdit}
                      disabled={loading}
                      type="button"
                    >
                      Save
                    </button>
                    <button
                      className="ml-2 px-2 py-1 rounded bg-gray-200 text-gray-600 font-bold text-xs"
                      onClick={cancelEdit}
                      disabled={loading}
                      type="button"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <span
                      className={`text-gray-700 font-medium flex-1 ${
                        !cat?.isActive ? "line-through opacity-60" : ""
                      }`}
                    >
                      {cat?.name || <span className="italic text-gray-400">(No Name)</span>}
                    </span>
                    <button
                      className="ml-2 px-2 py-0.5 rounded bg-blue-100 text-blue-600 hover:bg-blue-200 text-xs"
                      onClick={() => handleEdit(cat)}
                      disabled={loading}
                      type="button"
                    >
                      Edit
                    </button>
                    <button
                      className="ml-2 px-2 py-0.5 rounded bg-red-100 text-red-600 hover:bg-red-200 text-xs"
                      onClick={() => handleDeleteCategory(cat?._id)}
                      disabled={loading}
                      type="button"
                    >
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
};

// Helper: Custom searchable category select (fully error-safe/production ready)
function CategorySelect({ value, onChange, options, onCreateCategory, loading, disabled }) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // Defensive categories
  const safeOptions = Array.isArray(options) ? options : [];

  // Current selected category object
  // Add safe checks in find
  const selectedOption = safeOptions.find(opt => opt?._id === value);

  // Filtered options based on query, with safe .name usage
  const filtered =
    query.trim()
      ? safeOptions.filter(opt =>
          ((opt?.name || "").toLowerCase()).includes(query.trim().toLowerCase())
        )
      : safeOptions;

  // Handle input select
  const handleSelect = (cat) => {
    onChange(cat?._id);
    setQuery(cat?.name || "");
    setShowDropdown(false);
  };

  // Handle input change
  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setShowDropdown(true);
    // If clearing
    if (!e.target.value) {
      onChange("");
    }
  };

  // Handle blur
  const inputRef = useRef();
  useEffect(() => {
    if (selectedOption) setQuery(selectedOption?.name || "");
  }, [selectedOption]);

  // If enter and not found, create new (with safe check!)
  const handleKeyDown = async (e) => {
    if (
      e.key === "Enter" &&
      query.trim() &&
      !filtered.find(cat => (cat?.name || "").toLowerCase() === query.trim().toLowerCase())
    ) {
      e.preventDefault();
      await onCreateCategory(query.trim());
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={() => setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        onKeyDown={handleKeyDown}
        placeholder="Type or select category"
        className={`w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm bg-white ${disabled ? "opacity-60 pointer-events-none" : ""}`}
        required
        disabled={disabled || loading}
      />
      {showDropdown && filtered.length > 0 && (
        <div className="absolute z-40 left-0 right-0 bg-white border border-gray-200 rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
          {filtered.map((cat) => (
            <div
              key={cat?._id || Math.random()}
              onMouseDown={() => handleSelect(cat)}
              className="cursor-pointer px-4 py-2 hover:bg-blue-100 text-gray-800"
            >
              {cat?.name || <span className="italic text-gray-400">(No Name)</span>}
            </div>
          ))}
        </div>
      )}
      {/* Create new option if not found (error-safe) */}
      {showDropdown && query.trim() && !loading && !filtered.some(cat => (cat?.name || "").toLowerCase() === query.trim().toLowerCase()) && (
        <div
          className="absolute z-50 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 cursor-pointer text-blue-700 font-medium hover:bg-blue-50"
          onMouseDown={() => onCreateCategory(query.trim())}
        >
          + Create "{query.trim()}"
        </div>
      )}
    </div>
  );
}

// Model fields from product-model.js (Category now ObjectId reference):

const defaultForm = {
  name: "",
  slug: "",
  category: "",
  brand: "",
  sku: "",
  price: "",
  salePrice: "",
  stock: "",
  description: "",
  shortDescription: "",
  isFeatured: false,
  isActive: true,
  tags: "",
  warranty: "",
  imageAlt: "",
  // image will be handled separately
};

const ProductForm = ({
  formData,
  setFormData,
  image,
  setImage,
  editMode,
  onSubmit,
  onCancel,
  loading,
  categoryOptions,
  onCategoryCreate,
  categoriesLoading,
}) => {
  const nameRef = useRef(null);
  useEffect(() => {
    if (nameRef.current) nameRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "name") {
      setFormData((prev) => ({
        ...prev,
        name: value,
        slug: value.toLowerCase().trim().replace(/\s+/g, "-"),
      }));
    } else if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCategoryChange = (catId) => {
    setFormData((prev) => ({
      ...prev,
      category: catId,
    }));
  };

  return (
    <form
      onSubmit={onSubmit}
      autoComplete="off"
      className="relative grid grid-cols-1 md:grid-cols-2 gap-6"
      style={{ minHeight: "calc(100vh - 200px)" }}
    >
      {/* Name */}
      <div>
        <label htmlFor="name" className="block font-semibold text-gray-700 mb-1">
          Product Name <span className="text-red-500">*</span>
        </label>
        <input
          ref={nameRef}
          type="text"
          name="name"
          id="name"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. Dahua 4MP Dome Camera"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      {/* Slug */}
      <div>
        <label htmlFor="slug" className="block font-semibold text-gray-700 mb-1">
          Slug <span className="text-gray-400">(auto-generated)</span>
        </label>
        <input
          type="text"
          name="slug"
          id="slug"
          className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg text-lg text-gray-500 focus:outline-none cursor-not-allowed"
          placeholder="Auto-generated slug"
          readOnly
          tabIndex={-1}
          value={formData.slug}
        />
      </div>
      {/* Category (Dynamic, searchable, addable) */}
      <div>
        <label htmlFor="category" className="block font-semibold text-gray-700 mb-1">
          Category <span className="text-red-500">*</span>
        </label>
        <CategorySelect
          value={formData.category}
          onChange={handleCategoryChange}
          options={categoryOptions}
          onCreateCategory={onCategoryCreate}
          loading={categoriesLoading}
          disabled={loading}
        />
        <div className="mt-1 text-xs text-gray-400">
          Start typing to search or create a new category.
        </div>
      </div>
      {/* Price */}
      <div>
        <label htmlFor="price" className="block font-semibold text-gray-700 mb-1">
          Price
        </label>
        <input
          type="number"
          name="price"
          id="price"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. 3400"
          value={formData.price}
          onChange={handleChange}
          min="0"
        />
      </div>
      {/* Sale Price */}
      <div>
        <label htmlFor="salePrice" className="block font-semibold text-gray-700 mb-1">
          Sale Price
        </label>
        <input
          type="number"
          name="salePrice"
          id="salePrice"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. 2999"
          value={formData.salePrice}
          onChange={handleChange}
          min="0"
        />
      </div>
      {/* Brand */}
      <div>
        <label htmlFor="brand" className="block font-semibold text-gray-700 mb-1">
          Brand
        </label>
        <input
          type="text"
          name="brand"
          id="brand"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. Dahua"
          value={formData.brand}
          onChange={handleChange}
        />
      </div>
      {/* SKU */}
      <div>
        <label htmlFor="sku" className="block font-semibold text-gray-700 mb-1">
          SKU
        </label>
        <input
          type="text"
          name="sku"
          id="sku"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="Unique SKU"
          value={formData.sku}
          onChange={handleChange}
        />
      </div>
      {/* Stock */}
      <div>
        <label htmlFor="stock" className="block font-semibold text-gray-700 mb-1">
          Stock
        </label>
        <input
          type="number"
          name="stock"
          id="stock"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. 25"
          value={formData.stock}
          onChange={handleChange}
          min="0"
        />
      </div>
      {/* Warranty */}
      <div>
        <label htmlFor="warranty" className="block font-semibold text-gray-700 mb-1">
          Warranty
        </label>
        <input
          type="text"
          name="warranty"
          id="warranty"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. 2 Years"
          value={formData.warranty}
          onChange={handleChange}
        />
      </div>
      {/* Tags */}
      <div>
        <label htmlFor="tags" className="block font-semibold text-gray-700 mb-1">
          Tags (comma separated)
        </label>
        <input
          type="text"
          name="tags"
          id="tags"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="e.g. Bestseller,New,Limited"
          value={formData.tags}
          onChange={handleChange}
        />
      </div>
      {/* Short Description */}
      <div className="md:col-span-2">
        <label htmlFor="shortDescription" className="block font-semibold text-gray-700 mb-1">
          Short Description
        </label>
        <textarea
          name="shortDescription"
          id="shortDescription"
          rows={2}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="A brief summary for internal use or listing."
          value={formData.shortDescription}
          onChange={handleChange}
        />
      </div>
      {/* Description */}
      <div className="md:col-span-2">
        <label htmlFor="description" className="block font-semibold text-gray-700 mb-1">
          Description
        </label>
        <textarea
          name="description"
          id="description"
          rows={3}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="Full product details and features."
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      {/* Image Upload */}
      <div className="md:col-span-2">
        <label className="block font-semibold text-gray-700 mb-1" htmlFor="image">
          Product Image
        </label>
        <input
          type="file"
          id="image"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="block w-full bg-white px-0 py-1 border-0 focus:outline-none text-base"
        />
        {image && (
          <div className="mt-2 text-xs text-gray-500 font-medium">
            Selected: {image.name}
          </div>
        )}
        <input
          type="text"
          name="imageAlt"
          id="imageAlt"
          className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg text-lg focus:border-blue-500 focus:ring focus:ring-blue-100 transition shadow-sm"
          placeholder="Image Alt Text (for accessibility)"
          value={formData.imageAlt}
          onChange={handleChange}
        />
      </div>
      {/* isFeatured */}
      <div className="md:col-span-2 flex items-center gap-3 mt-2">
        <input
          type="checkbox"
          id="isFeatured"
          name="isFeatured"
          checked={formData.isFeatured}
          onChange={handleChange}
          className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-400 rounded"
        />
        <label htmlFor="isFeatured" className="font-medium text-gray-700">
          Mark as Featured Product
        </label>
      </div>
      {/* isActive */}
      <div className="md:col-span-2 flex items-center gap-3 mt-2">
        <input
          type="checkbox"
          id="isActive"
          name="isActive"
          checked={formData.isActive}
          onChange={handleChange}
          className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-400 rounded"
        />
        <label htmlFor="isActive" className="font-medium text-gray-700">
          Product is Active (available for customers)
        </label>
      </div>
      {/* Sticky Form Actions */}
      <div className="md:col-span-2 flex justify-end gap-3 pt-2 pb-2">
        <div className="sticky bottom-0 left-0 right-0 flex gap-3 justify-end bg-white/90 z-20 px-2 py-2 rounded-b-2xl">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center px-4 py-1.5 rounded-lg border font-semibold text-gray-700 bg-white hover:bg-gray-50 border-gray-300 transition disabled:opacity-60 disabled:pointer-events-none text-sm"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="relative inline-flex items-center gap-2 px-6 py-1.5 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 shadow hover:from-blue-800 hover:to-cyan-700 transition focus:ring-2 focus:ring-blue-100 active:scale-95 disabled:opacity-75 disabled:pointer-events-none text-sm"
            disabled={loading}
          >
            {loading && <Spinner size={16} />}
            {!loading && (editMode ? "Update Product" : "Save Product")}
            {loading && (editMode ? "Updating..." : "Saving...")}
          </button>
        </div>
      </div>
    </form>
  );
};

// ========== MAIN PRODUCT ADMIN DASHBOARD COMPONENT
const Product = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [formData, setFormData] = useState({ ...defaultForm });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initLoading, setInitLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [categoriesError, setCategoriesError] = useState(""); // For error messaging

  // Defensive fallback for categories everywhere
  const safeCategories = Array.isArray(categories) ? categories : [];

  // Fetch products
  const fetchProducts = async () => {
    try {
      setInitLoading(true);
      // Populate category field
      const res = await axios.get(PRODUCT_API);
      setProducts(Array.isArray(res?.data?.data) ? res.data.data : []);
      setInitLoading(false);
    } catch (e) {
      setInitLoading(false);
    }
  };

  // Fetch all categories, error-safe, maps response, debugs.
  const fetchCategories = async () => {
    setCategoriesLoading(true);
    setCategoriesError("");
    try {
      const res = await axios.get(CATEGORY_API);

      let data = res?.data?.data;
      // Map if array of category objects is returned, else fallback empty array
      let mappedCategories = [];

      if (Array.isArray(data)) {
        // Accept either ._id or .id, .name or .categoryName
        mappedCategories = data.map(cat => ({
          _id: cat?._id || cat?.id || "",
          name: cat?.name ?? cat?.categoryName ?? "",
          isActive: typeof cat?.isActive === 'boolean' ? cat.isActive : true,
          // Pass through extra fields for future compatibility
          ...cat,
        }));
      } else {
        mappedCategories = [];
      }

      console.log("Categories API Response:", mappedCategories);

      // If no valid name or id, drop category (defensive)
      setCategories(mappedCategories.filter(cat => (cat?._id && (typeof cat?.name === 'string' || typeof cat?.name === 'number'))));
      setCategoriesError(mappedCategories.length === 0 ? "No categories found" : "");
    } catch (err) {
      setCategories([]);
      setCategoriesError("Failed to fetch categories.");
      console.error("Category fetch error:", err?.response || err);
    }
    setCategoriesLoading(false);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Open new form
  const handleOpenAdd = () => {
    setEditMode(false);
    setEditProductId(null);
    setFormData({ ...defaultForm });
    setImage(null);
    setShowForm(true);
  };

  // Open edit form
  const handleOpenEdit = (product) => {
    setEditMode(true);
    setEditProductId(product?._id);
    setFormData({
      name: product?.name || "",
      slug: product?.slug || "",
      category:
        product?.category && typeof product?.category === "object"
          ? product.category._id
          : product?.category || "",
      brand: product?.brand || "",
      sku: product?.sku || "",
      price: product?.price ?? "",
      salePrice: product?.salePrice ?? "",
      stock: product?.stock ?? "",
      description: product?.description || "",
      shortDescription: product?.shortDescription || "",
      isFeatured: !!product?.isFeatured,
      isActive: product?.isActive !== undefined ? product.isActive : true,
      tags:
        Array.isArray(product?.tags)
          ? product.tags.join(",")
          : product?.tags || "",
      warranty: product?.warranty || "",
      imageAlt: product?.imageAlt || "",
    });
    setImage(null);
    setShowForm(true);
  };

  // Close modal/form and clear state
  const handleCancel = () => {
    setShowForm(false);
    setEditMode(false);
    setEditProductId(null);
    setImage(null);
    setFormData({ ...defaultForm });
  };

  // If creating new category from product form
  const handleCategoryCreate = async (name) => {
    if (!name.trim()) return;
    setCategoriesLoading(true);
    try {
      const res = await axios.post(CATEGORY_API, { name });
      await fetchCategories();
      setFormData((prev) => ({
        ...prev,
        category: res?.data?.data?._id || "",
      }));
    } catch (err) {
      window.alert(
        (err?.response?.data?.error) ||
          "Error creating category."
      );
    }
    setCategoriesLoading(false);
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        // handle tags as array
        if (key === "tags") {
          const tagArr = (formData.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          data.append("tags", JSON.stringify(tagArr));
        } else if (key === "category") {
          // The backend expects ObjectId, so send as is
          data.append("category", formData.category);
        } else {
          data.append(key, formData[key]);
        }
      });
      if (image) data.append("image", image);

      if (editMode && editProductId) {
        await axios.put(`${PRODUCT_API}/${editProductId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        window.alert("Product Updated Successfully");
      } else {
        await axios.post(PRODUCT_API, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        window.alert("Product Added Successfully");
      }
      setLoading(false);
      handleCancel();
      fetchProducts();
    } catch (err) {
      window.alert(
        (err?.response && err.response.data && err.response.data.error) ||
        "Error saving product."
      );
      setLoading(false);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Delete Product?")) return;
    try {
      await axios.delete(`${PRODUCT_API}/${id}`);
      fetchProducts();
    } catch {}
  };

  return (
    <section className="min-h-screen bg-gradient-to-bl from-gray-50 via-blue-50 to-cyan-50 p-4 md:p-10 transition-all">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap gap-y-3 justify-between items-center mb-8 pb-2 border-b border-blue-100">
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight flex items-center gap-2">
            <span className="text-2xl">📦</span> Product Management
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setShowCategoryManager(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 text-white rounded-xl shadow hover:from-purple-800 hover:to-pink-700 font-bold text-sm transition focus:ring-2 focus:ring-purple-200 active:scale-95"
              type="button"
            >
              <span className="text-base">🏷️</span>
              Manage Categories
            </button>
            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white rounded-xl shadow hover:from-blue-800 hover:to-cyan-700 focus:outline-none font-bold text-sm transition focus:ring-2 focus:ring-blue-100 active:scale-95"
              data-testid="add-product"
              type="button"
            >
              <span className="text-lg">＋</span>
              Add Product
            </button>
          </div>
        </div>
        <CategoryManagement
          show={showCategoryManager}
          onClose={() => setShowCategoryManager(false)}
          categories={safeCategories}
          fetchCategories={fetchCategories}
        />
        <Modal
          show={showForm}
          onClose={handleCancel}
          title={editMode ? "Edit Product" : "Add Product"}
        >
          <ProductForm
            formData={formData}
            setFormData={setFormData}
            image={image}
            setImage={setImage}
            editMode={editMode}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={loading}
            categoryOptions={safeCategories}
            onCategoryCreate={handleCategoryCreate}
            categoriesLoading={categoriesLoading}
          />
        </Modal>
        {/* Category loading and error display */}
        <div>
          {categoriesLoading && (
            <div className="flex items-center gap-2 mb-2 text-blue-500">
              <Spinner size={16} /> <span>Loading categories...</span>
            </div>
          )}
          {!categoriesLoading && categoriesError && (
            <div className="mb-2 text-red-500 font-medium">{categoriesError}</div>
          )}
        </div>
        {/* Product Grid */}
        <div className="mt-10">
          {initLoading ? (
            <div className="flex flex-col items-center justify-center py-24 text-blue-600">
              <Spinner size={48} />
              <span className="mt-6 text-lg font-semibold opacity-80 animate-pulse">
                Loading products...
              </span>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-28">
              <div className="text-7xl mb-6 select-none opacity-70">📦</div>
              <div className="max-w-xl text-gray-500 text-center mb-6 text-lg font-medium">
                <span className="block font-bold text-2xl text-gray-700 mb-1">
                  No products found
                </span>
                <span>
                  Start building your catalog! Click{" "}
                  <span className="text-blue-600 font-semibold underline">Add Product</span> to create your first product.
                </span>
              </div>
              <button
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white rounded-xl shadow-md hover:from-blue-800 hover:to-cyan-700 focus:outline-none font-semibold text-sm focus:ring-2 focus:ring-blue-100 active:scale-95"
              >
                <span className="text-lg">＋</span>
                Add Product
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <div
                  key={product?._id}
                  className="relative group bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[405px] overflow-hidden transition-all duration-200 hover:shadow-2xl"
                >
                  {/* Product Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center rounded-t-2xl border-b border-gray-100 relative">
                    {product?.image?.url ? (
                      <img
                        src={product.image?.url}
                        alt={product?.imageAlt || product?.name || product?.title || ""}
                        className="object-contain h-40 w-auto max-w-[90%] transition-transform duration-200 group-hover:scale-[1.04]"
                        draggable={false}
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-200 text-[56px] select-none">
                        <span role="img" aria-label="box">
                          📦
                        </span>
                      </div>
                    )}
                    {product?.isFeatured && (
                      <span className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 text-white rounded-full px-3 py-0.5 text-base font-extrabold shadow drop-shadow filter backdrop-blur-sm select-none">
                        ★
                      </span>
                    )}
                  </div>
                  {/* Card Body */}
                  <div className="flex-1 p-4 flex flex-col gap-2 justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3
                          className="font-semibold text-[18px] text-gray-800 truncate max-w-[83%] leading-snug"
                          title={product?.name || product?.title}
                        >
                          {product?.name || product?.title}
                        </h3>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-black text-blue-700 tracking-tight leading-[1.1]">
                          {product?.salePrice
                            ? `₹${product.salePrice}`
                            : product?.price
                            ? `₹${product.price}`
                            : "—"}
                        </span>
                        {product?.price && product?.salePrice && (
                          <span className="text-gray-400 line-through text-base font-medium">
                            ₹{product.price}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2 text-xs mt-3">
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 font-semibold rounded">
                          {/* CATEGORY CORRECTED DISPLAY (always safe) */}
                          {(
                            product?.category && typeof product?.category === "object"
                              ? product?.category?.name
                              : safeCategories.find(cat => cat?._id === product?.category)?.name
                          ) || "Uncategorized"}
                        </span>
                        {product?.brand && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-500 font-medium rounded">
                            {product.brand}
                          </span>
                        )}
                        {Array.isArray(product?.tags)
                          ? product?.tags.map((tg, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 bg-purple-100 text-purple-600 font-semibold rounded"
                            >
                              {tg}
                            </span>
                          ))
                          : product?.tags &&
                            <span className="px-2 py-0.5 bg-purple-100 text-purple-600 font-semibold rounded">
                              {product.tags}
                            </span>
                        }
                      </div>
                      {product?.shortDescription && (
                        <div className="mt-2 text-gray-600 text-xs truncate">
                          {product.shortDescription}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-1.5 mt-3">
                      {/* Edit Button */}
                      <button
                        onClick={() => handleOpenEdit(product)}
                        className="flex-1 inline-flex items-center justify-center px-0 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold text-xs shadow transition hover:from-blue-700 hover:to-cyan-700 active:scale-95 focus:outline-none gap-1"
                        tabIndex={0}
                      >
                        <span className="inline-block">
                          <svg className="w-4 h-4 text-white/70 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6.586-6.586a2 2 0 112.828 2.828L11.828 13.828a4 4 0 01-1.414.942l-4.243 1.415 1.415-4.243a4 4 0 01.942-1.414z"/>
                          </svg>
                        </span>
                        Edit
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(product?._id)}
                        className="flex-1 inline-flex items-center justify-center px-0 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-semibold text-xs shadow transition hover:from-red-700 hover:to-pink-700 active:scale-95 focus:outline-none gap-1"
                        tabIndex={0}
                      >
                        <span className="inline-block">
                          <svg className="w-4 h-4 text-white/70 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                          </svg>
                        </span>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Product;