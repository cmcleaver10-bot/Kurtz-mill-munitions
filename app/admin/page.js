"use client";

import { useState, useEffect } from "react";
import { db, storage } from "@/lib/firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { LogOut, Plus, Trash2, Edit2, Image as ImageIcon, Download, Star, X, History } from "lucide-react";
import Image from "next/image";

const normalizeImages = (product) => {
  const list = [];
  if (Array.isArray(product?.images)) {
    for (const url of product.images) {
      if (url && !list.includes(url)) list.push(url);
    }
  }
  if (product?.image && !list.includes(product.image)) {
    list.unshift(product.image);
  }
  return list;
};

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Auth state
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Dashboard Data
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    collectionType: "ammunition",
    brand: "",
    caliber: "",
    description: "",
    featured: false,
    images: [],
    previousImages: []
  });
  const [newImageFiles, setNewImageFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");

  // Note: Only fetch products once the password unlocks the dashboard.
  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated]);

  const checkAuth = (e) => {
    if (e) e.preventDefault();
    setAuthError("");
    if (password === "KurtzMill2026") {
      setIsAuthenticated(true);
    } else {
      setAuthError("Incorrect password.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const items = querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setProducts(items);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
    setIsLoading(false);
  };

  const handleExportBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      shop: "Kurtz Mill Munitions LLC",
      totalProducts: products.length,
      products: products.map((product) => ({
        ...product,
        images: normalizeImages(product),
        previousImages: Array.isArray(product.previousImages) ? product.previousImages : [],
      })),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kmm-products-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = async (files) => {
    if (!files || files.length === 0) return [];
    const uploadedUrls = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadProgress(`Uploading photo ${i + 1} of ${files.length}...`);
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storageRef = ref(storage, `products/${Date.now()}_${i}_${safeName}`);
      await uploadBytes(storageRef, file);
      const downloadUrl = await getDownloadURL(storageRef);
      uploadedUrls.push(downloadUrl);
    }
    return uploadedUrls;
  };

  const handleAddFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setNewImageFiles((prev) => [...prev, ...files]);
    e.target.value = "";
  };

  const removePendingFile = (idx) => {
    setNewImageFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeExistingImage = (url) => {
    // Keep removed photo URLs in previousImages so nothing is ever lost as a backup
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((u) => u !== url),
      previousImages: prev.previousImages.includes(url)
        ? prev.previousImages
        : [...prev.previousImages, url],
    }));
  };

  const makePrimaryImage = (url) => {
    setFormData((prev) => ({
      ...prev,
      images: [url, ...prev.images.filter((u) => u !== url)],
    }));
  };

  const restoreBackupImage = (url) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.includes(url) ? prev.images : [...prev.images, url],
      previousImages: prev.previousImages.filter((u) => u !== url),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    setUploadProgress("");

    try {
      const uploadedUrls = await handleImageUpload(newImageFiles);
      const combinedImages = [...formData.images, ...uploadedUrls].filter(Boolean);
      const primaryImage = combinedImages[0] || "";

      const payload = {
        title: formData.title,
        price: parseFloat(formData.price) || 0,
        collection: formData.collectionType,
        brand: formData.brand,
        caliber: formData.caliber,
        description: formData.description,
        featured: formData.featured,
        image: primaryImage,
        images: combinedImages,
        previousImages: formData.previousImages || [],
        updatedAt: new Date().toISOString()
      };

      if (editingId) {
        await updateDoc(doc(db, "products", editingId), payload);
      } else {
        await addDoc(collection(db, "products"), { ...payload, createdAt: new Date().toISOString() });
      }

      setFormData({
        title: "", price: "", collectionType: "ammunition", brand: "", caliber: "", description: "", featured: false, images: [], previousImages: []
      });
      setNewImageFiles([]);
      setEditingId(null);
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert(`Failed to save product: ${error?.message || "Check Firebase Storage & Firestore rules."}`);
    }
    setUploadProgress("");
    setUploading(false);
  };

  const handleDelete = async (product) => {
    if (confirm("Are you sure you want to delete this product? (Uploaded image files remain safely backed up in Firebase Storage.)")) {
      await deleteDoc(doc(db, "products", product.id));
      fetchProducts();
    }
  };

  const openEdit = (product) => {
    setFormData({
      title: product.title || "",
      price: product.price || "",
      collectionType: product.collection || "ammunition",
      brand: product.brand || "",
      caliber: product.caliber || "",
      description: product.description || "",
      featured: product.featured || false,
      images: normalizeImages(product),
      previousImages: Array.isArray(product.previousImages) ? product.previousImages : []
    });
    setEditingId(product.id);
    setNewImageFiles([]);
    setIsModalOpen(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-neutral-900 p-10 rounded-2xl border border-white/10">
          <div>
            <h2 className="text-center text-3xl font-extrabold text-white tracking-widest uppercase">Admin Login</h2>
            <p className="mt-2 text-center text-sm text-[var(--primary)] uppercase tracking-wider">Kurtz Mill Munitions System</p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={checkAuth}>
            <div className="rounded-md shadow-sm">
              <input
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-white/10 bg-black text-white placeholder-gray-500 rounded-md focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] sm:text-sm"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {authError && <div className="text-red-500 text-sm text-center font-medium bg-red-500/10 py-2 rounded">{authError}</div>}
            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold uppercase tracking-widest rounded-md text-black bg-[var(--primary)] hover:scale-105 transition-transform"
              >
                Access Dashboard
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-14 md:pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-12 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Manage your inventory, unlimited product photos, and photo backups.</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-bold"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest text-[var(--primary)]">Products Directory</h2>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportBackup}
              disabled={products.length === 0}
              className="flex items-center gap-2 bg-neutral-900 text-white border border-white/15 px-4 py-2 rounded font-bold text-xs uppercase tracking-widest hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors disabled:opacity-40"
            >
              <Download size={15} /> Backup Photos &amp; Data
            </button>
            <button
              onClick={() => {
                setFormData({ title: "", price: "", collectionType: "ammunition", brand: "", caliber: "", description: "", featured: false, images: [], previousImages: [] });
                setEditingId(null);
                setNewImageFiles([]);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform"
            >
              <Plus size={16} /> Add Product
            </button>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-black/50 border-b border-white/5 uppercase tracking-widest text-xs text-muted-foreground">
                <tr>
                  <th className="px-6 py-4 font-semibold">Photos</th>
                  <th className="px-6 py-4 font-semibold">Product Name</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground">
                      {isLoading ? "Fetching from database..." : "No products found. Add one to get started."}
                    </td>
                  </tr>
                ) : (
                  products.map((product) => {
                    const imgs = normalizeImages(product);
                    return (
                      <tr key={product.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-12 w-12 rounded bg-neutral-800 relative overflow-hidden border border-white/10 flex items-center justify-center shrink-0">
                              {imgs[0] ? (
                                <Image src={imgs[0]} fill unoptimized className="object-cover" alt={product.title} />
                              ) : (
                                <ImageIcon size={20} className="text-muted-foreground" />
                              )}
                            </div>
                            {imgs.length > 1 && (
                              <span className="text-[10px] font-bold text-[var(--primary)] bg-[var(--primary)]/10 px-2 py-0.5 rounded-full">
                                {imgs.length}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold">{product.title}</td>
                        <td className="px-6 py-4">
                          <span className="bg-[var(--primary)] text-black font-bold uppercase tracking-widest text-[10px] px-2 py-1 rounded">
                            {product.collection}
                          </span>
                          {product.featured && (
                             <span className="ml-2 bg-white text-black font-bold uppercase tracking-widest text-[10px] px-2 py-1 rounded">
                                Featured
                             </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">${parseFloat(product.price).toFixed(2)}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <button onClick={() => openEdit(product)} className="text-white hover:text-[var(--primary)] transition-colors p-2">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDelete(product)} className="text-muted-foreground hover:text-red-500 transition-colors p-2">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
              <h3 className="text-xl font-bold uppercase tracking-widest">
                {editingId ? "Edit Product" : "Add New Product"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-white font-bold text-xl">
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Product Name*</label>
                  <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)]" placeholder="E.g., Federal Premium 308 Win" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Price*</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-muted-foreground">$</span>
                    <input type="number" step="0.01" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-[var(--primary)]" placeholder="0.00" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Category*</label>
                  <select required value={formData.collectionType} onChange={(e) => setFormData({...formData, collectionType: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)]">
                    <option value="ammunition">Ammunition</option>
                    <option value="parts">Parts & Accessories</option>
                    <option value="firearms">Used Firearms</option>
                    <option value="merch">Merchandise</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Brand / Sub-Text</label>
                  <input type="text" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)]" placeholder="E.g., Sig Sauer or Federal" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Description</label>
                <textarea rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] resize-none" placeholder="Product details..."></textarea>
              </div>

              <div className="space-y-4 border border-white/10 rounded-xl p-4 bg-black/40">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--primary)] block">
                    Product Photos (No Count Limit)
                  </label>
                  <span className="text-[11px] text-muted-foreground">
                    {formData.images.length + newImageFiles.length} attached
                  </span>
                </div>

                {formData.images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {formData.images.map((url, idx) => (
                      <div key={url} className="relative group rounded-lg overflow-hidden border border-white/10 aspect-square bg-neutral-800">
                        <Image src={url} fill unoptimized className="object-cover" alt={`Product photo ${idx + 1}`} />
                        {idx === 0 && (
                          <span className="absolute bottom-1 left-1 bg-[var(--primary)] text-black text-[9px] font-black uppercase px-1.5 py-0.5 rounded">
                            Primary
                          </span>
                        )}
                        <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {idx !== 0 && (
                            <button
                              type="button"
                              onClick={() => makePrimaryImage(url)}
                              title="Set as primary photo"
                              className="p-1 bg-black/80 text-[var(--primary)] rounded hover:bg-[var(--primary)] hover:text-black"
                            >
                              <Star size={12} />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeExistingImage(url)}
                            title="Move to backup history"
                            className="p-1 bg-black/80 text-red-400 rounded hover:bg-red-500 hover:text-white"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {newImageFiles.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-bold">Queued to upload:</p>
                    <div className="flex flex-wrap gap-2">
                      {newImageFiles.map((file, idx) => (
                        <span key={`${file.name}-${idx}`} className="inline-flex items-center gap-1.5 text-xs bg-neutral-800 border border-white/10 px-2.5 py-1 rounded-full">
                          <span className="max-w-[160px] truncate">{file.name}</span>
                          <button type="button" onClick={() => removePendingFile(idx)} className="text-muted-foreground hover:text-red-400">
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAddFiles}
                  className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-[var(--primary)] file:text-black hover:file:opacity-90"
                />
                <p className="text-[11px] text-muted-foreground">
                  Select one or multiple photos at once. Previously removed photos stay saved in backup history below and in Firebase Storage.
                </p>

                {formData.previousImages?.length > 0 && (
                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <History size={12} className="text-[var(--primary)]" /> Backup History ({formData.previousImages.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {formData.previousImages.map((url) => (
                        <button
                          key={url}
                          type="button"
                          onClick={() => restoreBackupImage(url)}
                          title="Click to restore photo"
                          className="relative h-12 w-12 rounded overflow-hidden border border-white/15 opacity-70 hover:opacity-100 hover:border-[var(--primary)] transition-all"
                        >
                          <Image src={url} fill unoptimized className="object-cover" alt="Backup photo" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="featured" checked={formData.featured} onChange={(e) => setFormData({...formData, featured: e.target.checked})} className="w-5 h-5 rounded border-white/10 bg-black text-[var(--primary)] focus:ring-[var(--primary)] focus:ring-offset-black" />
                <label htmlFor="featured" className="text-sm font-bold uppercase tracking-widest">Mark as Featured (Homepage)</label>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-sm text-white hover:text-muted-foreground uppercase tracking-widest transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={uploading} className="px-6 py-3 bg-[var(--primary)] text-black rounded font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center gap-2">
                  {uploading ? (
                     <span className="animate-pulse">{uploadProgress || "Saving..."}</span>
                  ) : (
                     <>{editingId ? "Update Product" : "Create Product"}</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
