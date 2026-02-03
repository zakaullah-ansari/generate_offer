import { useState } from "react";
import Spinner from "../components/Spinner";

/**
 * Frontend form data
 * NOTE: keep everything as string
 * Backend will handle conversion
 */
type OfferData = {
  REF_NO: string;
  DATE: string;
  CLIENT_NAME: string;
  CLIENT_ADDRESS1: string;
  CLIENT_ADDRESS2: string;
  CLIENT_ADDRESS3: string;
  CONTACT_PERSON: string;
  PROJECT_NAME: string;
  LOCATION: string;
  NATURE_OF_DEVELOPMENT: string;
  TOTAL_BUILTUP_AREA: string;
  DESIGN_ARCHITECT: string;
  STRUCTURAL_CONSULTANT: string;
  PM_CONSULTANTS: string;
  POWER_SUPPLIER: string;
  WATER_SOURCE: string;
};

const initialState: OfferData = {
  REF_NO: "",
  DATE: "",
  CLIENT_NAME: "",
  CLIENT_ADDRESS1: "",
  CLIENT_ADDRESS2: "",
  CLIENT_ADDRESS3: "",
  CONTACT_PERSON: "",
  PROJECT_NAME: "",
  LOCATION: "",
  NATURE_OF_DEVELOPMENT: "",
  TOTAL_BUILTUP_AREA: "",
  DESIGN_ARCHITECT: "",
  STRUCTURAL_CONSULTANT: "",
  PM_CONSULTANTS: "",
  POWER_SUPPLIER: "",
  WATER_SOURCE: "",
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}



export default function CreateOffer() {
  const [form, setForm] = useState<OfferData>(initialState);
  const [loading, setLoading] = useState(false);

  /**
   * Handles all input changes
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /**
   * Submit → call backend → download DOCX
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let url: string | null = null;

    try {
      const res = await fetch("http://localhost:8000/generate-offer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const blob = await res.blob();
      url = window.URL.createObjectURL(blob);

      const fileName = `Offer_${form.REF_NO || "REF"}_${form.CLIENT_NAME || "Client"}.docx`;

      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
    } finally {
      if (url) window.URL.revokeObjectURL(url);
      setLoading(false);
    }
  };

  return (


    <div className="min-h-screen bg-gray-100 p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-3"
        >
          <h2 className="text-2xl font-semibold mb-4">Create Offer</h2>

          <Field label="Reference No">
            <input
              name="REF_NO"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Date">
            <input
              type="date"
              name="DATE"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Client Name">
            <input
              name="CLIENT_NAME"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Client Address Line 1">
            <input
              name="CLIENT_ADDRESS1"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Client Address Line 2">
            <input
              name="CLIENT_ADDRESS2"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Client Address Line 3">
            <input
              name="CLIENT_ADDRESS3"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Contact Person">
            <input
              name="CONTACT_PERSON"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Client Name">
            <input
              name="CLIENT_NAME"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Project Name">
            <input
              name="PROJECT_NAME"
              placeholder="Project Name"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Location">
            <input
              name="LOCATION"
              placeholder="Location"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Nature of Development">
            <input
              name="NATURE_OF_DEVELOPMENT"
              placeholder="Nature of Development"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Total Built-up Area">
            <input
              name="TOTAL_BUILTUP_AREA"
              placeholder="Total Built-up Area"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Design Architect">
            <input
              name="DESIGN_ARCHITECT"
              placeholder="Design Architect"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Structural Consultant">
            <input
              name="STRUCTURAL_CONSULTANT"
              placeholder="Structural Consultant"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="PM Consultants">
            <input
              name="PM_CONSULTANTS"
              placeholder="PM Consultants"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <Field label="Power Supplier">
            <input
              name="POWER_SUPPLIER"
              placeholder="Power Supplier"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>
          <Field label="Water Source">
            <input
              name="WATER_SOURCE"
              placeholder="Water Source"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              onChange={handleChange}
            />
          </Field>

          <button
            type="submit"
            disabled={loading}
            className={`mt-4 w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-white
              ${loading ? "bg-gray-400" : "bg-black hover:bg-gray-800"}
            `}
          >
            {loading ? (
              <>
                <Spinner />
                Generating...
              </>
            ) : (
              "Download Offer"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
