import { useState } from "react";
import { uploadsUrl } from "../api/axios";

const PRODUCT_TYPES = [
  "Domestic Filter", "Domestic Parts", "Industrial Plant",
  "Industrial Parts", "Home Appliances", "Commercial Parts", "Commercial RO",
];

export default function ProductForm({ initial, onSubmit, submitting, submitLabel }) {
  const [form, setForm] = useState(
    initial || {
      productCode: "",
      type: PRODUCT_TYPES[0],
      productName: "",
      model: "",
      purificationBy: "",
      activatedMineralCartridgeMode: "",
      storageVol: "",
      dimensions: "",
      onlineTdsMeter: "",
      multiStage: "",
      details: "",
      price: "",
      status: "Yes",
    }
  );
  const [mainImage, setMainImage] = useState(null);
  const [preview, setPreview] = useState(initial?.mainImage ? uploadsUrl(initial.mainImage) : "");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleFile(e) {
    const file = e.target.files[0];
    setMainImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v ?? ""));
    if (mainImage) fd.append("mainImage", mainImage);
    onSubmit(fd);
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-row">
        <label>
          Product Code
          <input required placeholder="Auto-generated if blank" value={form.productCode}
            onChange={(e) => update("productCode", e.target.value)} disabled={!!initial} />
        </label>
        <label>
          Type
          <select value={form.type} onChange={(e) => update("type", e.target.value)}>
            {PRODUCT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>

      <label>
        Product Name
        <input required value={form.productName} onChange={(e) => update("productName", e.target.value)} />
      </label>

      <div className="form-row">
        <label>
          Model
          <input value={form.model} onChange={(e) => update("model", e.target.value)} />
        </label>
        <label>
          Price (Rs.)
          <input type="number" min="0" value={form.price} onChange={(e) => update("price", e.target.value)} />
        </label>
      </div>

      <div className="form-row">
        <label>
          Purification By
          <input value={form.purificationBy} onChange={(e) => update("purificationBy", e.target.value)} />
        </label>
        <label>
          Cartridge Mode
          <input value={form.activatedMineralCartridgeMode} onChange={(e) => update("activatedMineralCartridgeMode", e.target.value)} />
        </label>
      </div>

      <div className="form-row">
        <label>
          Storage Volume
          <input value={form.storageVol} onChange={(e) => update("storageVol", e.target.value)} />
        </label>
        <label>
          Dimensions
          <input value={form.dimensions} onChange={(e) => update("dimensions", e.target.value)} />
        </label>
      </div>

      <div className="form-row">
        <label>
          Online TDS Meter
          <input value={form.onlineTdsMeter} onChange={(e) => update("onlineTdsMeter", e.target.value)} />
        </label>
        <label>
          Multi Stage
          <input value={form.multiStage} onChange={(e) => update("multiStage", e.target.value)} />
        </label>
      </div>

      <label>
        Details
        <textarea rows={4} value={form.details} onChange={(e) => update("details", e.target.value)} />
      </label>

      <label>
        Status
        <select value={form.status} onChange={(e) => update("status", e.target.value)}>
          <option value="Yes">Active (visible on site)</option>
          <option value="No">Hidden</option>
        </select>
      </label>

      <label>
        Main Image
        <input type="file" accept="image/*" onChange={handleFile} />
      </label>
      {preview && <img src={preview} alt="preview" className="form-image-preview" />}

      <button className="btn-primary" disabled={submitting}>
        {submitting ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
