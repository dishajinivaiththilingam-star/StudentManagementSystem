


import React, { useEffect, useState } from "react";
import {
    FaStar,
    FaApple,
    FaCloudUploadAlt,
} from "react-icons/fa";

export default function AppleStorePro() {

    // ================= PRODUCTS =================
    const [products, setProducts] = useState([]);

    // ================= LOADING =================
    const [uploading, setUploading] = useState(false);

    // ================= FORM =================
    const [form, setForm] = useState({
        name: "",
        category: "iPhone",
        price: "",
        rating: "",
        description: "",
        images: [],
    });

    // ================= PREVIEW =================
    const [previewImages, setPreviewImages] = useState([]);

    // ================= FILTER =================
    const [filter, setFilter] = useState("All");

    const categories = [
        "All",
        "iPhone",
        "MacBook",
        "AirPods",
    ];

    // ================= LOAD PRODUCTS =================
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {

        try {

            const res = await fetch(
                "http://localhost:5001/products/get"
            );

            const data = await res.json();

            const formatted = data.map((item) => ({
                ...item,
                images: JSON.parse(item.image || "[]"),
            }));

            setProducts(formatted);

        } catch (err) {
            console.log(err);
        }
    };

    // ================= IMAGE SELECT =================
    const handleImageUpload = (e) => {

        const files = Array.from(e.target.files);

        setForm((prev) => ({
            ...prev,
            images: files,
        }));

        // PREVIEW
        const previews = files.map((file) =>
            URL.createObjectURL(file)
        );

        setPreviewImages(previews);
    };

    // ================= SAVE PRODUCT =================
    const addProduct = async () => {

        if (!form.name.trim()) {
            alert("Enter Product Name");
            return;
        }

        if (!form.price.trim()) {
            alert("Enter Product Price");
            return;
        }

        if (form.images.length === 0) {
            alert("Upload Product Images ✅");
            return;
        }

        try {

            setUploading(true);

            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("category", form.category);
            formData.append("price", form.price);
            formData.append("rating", form.rating);
            formData.append("description", form.description);

            form.images.forEach((img) => {
                formData.append("images", img);
            });

            const res = await fetch(
                "http://localhost:5001/products/post",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await res.json();

            console.log(data);

            alert("Product Added Successfully ✅");

            // RELOAD PRODUCTS
            fetchProducts();

            // RESET
            setForm({
                name: "",
                category: "iPhone",
                price: "",
                rating: "",
                description: "",
                images: [],
            });

            setPreviewImages([]);

        } catch (err) {

            console.log(err);
            alert("Upload Failed");

        }

        setUploading(false);
    };

    // ================= FILTERED PRODUCTS =================
    const filteredProducts =
        filter === "All"
            ? products
            : products.filter(
                (p) => p.category === filter
            );

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

            {/* ================= HEADER ================= */}
            <div className="bg-black text-white rounded-2xl p-5 flex justify-between items-center shadow-xl">

                <div className="flex items-center gap-3">
                    <FaApple size={35} />
                    <div>
                        <h1 className="text-3xl font-bold">
                            Apple Store Pro
                        </h1>

                        <p className="text-gray-300 text-sm">
                            Upload & Manage Products
                        </p>
                    </div>
                </div>

            </div>

            {/* ================= FORM ================= */}
            <div className="bg-white rounded-3xl shadow-2xl mt-8 p-8">

                <h2 className="text-2xl font-bold mb-6">
                    Add New Product
                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                    {/* NAME */}
                    <input
                        type="text"
                        placeholder="Product Name"
                        className="border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-black"
                        value={form.name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                name: e.target.value,
                            })
                        }
                    />

                    {/* CATEGORY */}
                    <select
                        className="border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-black"
                        value={form.category}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                category: e.target.value,
                            })
                        }
                    >
                        <option>iPhone</option>
                        <option>MacBook</option>
                        <option>AirPods</option>
                    </select>

                    {/* PRICE */}
                    <input
                        type="text"
                        placeholder="Price"
                        className="border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-black"
                        value={form.price}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                price: e.target.value,
                            })
                        }
                    />

                    {/* RATING */}
                    <input
                        type="text"
                        placeholder="Rating"
                        className="border-2 border-gray-200 p-3 rounded-xl focus:outline-none focus:border-black"
                        value={form.rating}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                rating: e.target.value,
                            })
                        }
                    />

                </div>

                {/* DESCRIPTION */}
                <textarea
                    rows="4"
                    placeholder="Product Description"
                    className="border-2 border-gray-200 p-3 rounded-xl w-full mt-5 focus:outline-none focus:border-black"
                    value={form.description}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            description: e.target.value,
                        })
                    }
                />

                {/* IMAGE UPLOAD */}
                <div className="mt-6 border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center bg-gray-50">

                    <FaCloudUploadAlt
                        size={50}
                        className="mx-auto text-gray-500"
                    />

                    <p className="mt-3 text-gray-600">
                        Upload Product Images
                    </p>

                    <input
                        type="file"
                        multiple
                        onChange={handleImageUpload}
                        className="mt-4"
                    />

                </div>

                {/* PREVIEW */}
                {previewImages.length > 0 && (

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

                        {previewImages.map((img, i) => (

                            <img
                                key={i}
                                src={img}
                                alt=""
                                className="h-32 w-full object-cover rounded-2xl shadow-md"
                            />

                        ))}

                    </div>

                )}

                {/* BUTTON */}
                <button
                    disabled={uploading}
                    onClick={addProduct}
                    className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-2xl mt-8 w-full text-lg font-semibold transition"
                >
                    {uploading
                        ? "Uploading..."
                        : "Save Product"}
                </button>

            </div>

            {/* ================= FILTER ================= */}
            <div className="flex gap-3 flex-wrap mt-10">

                {categories.map((cat) => (

                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2 rounded-full border transition ${filter === cat
                                ? "bg-black text-white"
                                : "bg-white"
                            }`}
                    >
                        {cat}
                    </button>

                ))}

            </div>

            {/* ================= PRODUCTS ================= */}
            <div className="grid md:grid-cols-3 gap-8 mt-8">

                {filteredProducts.map((p) => (

                    <div
                        key={p.id}
                        className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
                    >

                        <img
                            src={p.images[0]}
                            alt=""
                            className="h-64 w-full object-cover"
                        />

                        <div className="p-5">

                            <div className="flex justify-between items-center">

                                <h2 className="text-2xl font-bold">
                                    {p.name}
                                </h2>

                                <span className="bg-black text-white px-3 py-1 rounded-full text-sm">
                                    {p.category}
                                </span>

                            </div>

                            <p className="text-gray-500 mt-3 line-clamp-2">
                                {p.description}
                            </p>

                            <div className="flex justify-between items-center mt-5">

                                <h3 className="text-green-600 text-2xl font-bold">
                                    {p.price}
                                </h3>

                                <div className="flex items-center gap-1 text-yellow-500 text-lg">
                                    <FaStar />
                                    {p.rating}
                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}