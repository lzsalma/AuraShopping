import mongoose from "mongoose";
import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import productModel from "./models/productModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- CONFIG ---
const MONGO_URI = process.env.MONGO_URI;
const SEED_SOURCE_ROOT = path.join(__dirname, "seed_images");
// Ensure PORT matches your .env or defaults to 5000
const PORT = process.env.PORT || 5000;
const BASE_IMAGE_URL = `http://localhost:${PORT}/images/seed`;

// --- UTILS ---
function getAllFiles(dirPath, files = []) {
    if (!fs.existsSync(dirPath)) return [];

    fs.readdirSync(dirPath).forEach((file) => {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            getAllFiles(fullPath, files);
        } else if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
            files.push(fullPath);
        }
    });
    return files;
}

function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// --- MAIN ---
const seedProducts = async () => {
    if (!MONGO_URI) {
        console.error("❌ MONGO_URI missing in .env");
        process.exit(1);
    }

    try {
        console.log("🔌 Connecting to MongoDB...");
        await mongoose.connect(MONGO_URI);
        console.log("✅ MongoDB connected");

        // Clean existing products if needed (Optional: comment out if you want to append)
        // await productModel.deleteMany({});
        // console.log("🗑️  Old products cleared");

        if (!fs.existsSync(SEED_SOURCE_ROOT)) {
            console.error(`❌ Source folder not found: ${SEED_SOURCE_ROOT}`);
            process.exit(1);
        }

        const images = getAllFiles(SEED_SOURCE_ROOT);
        console.log(`🖼️  ${images.length} images found in seed_images`);

        if (images.length === 0) {
            console.warn("⚠️ No images found. Make sure d:\\orebishopping-yt\\orebishopping-yt\\server\\seed_images contains images.");
            process.exit(0);
        }

        let count = 0;
        for (const imagePath of images) {
            // Calculate relative path from seed_images root to preserve structure in URL
            // content of seed_images was copied to public/images/seed
            const relativePath = path.relative(SEED_SOURCE_ROOT, imagePath);

            // Convert Windows backslashes to forward slashes for URL
            const urlPath = `${BASE_IMAGE_URL}/${relativePath.replace(/\\/g, "/")}`;

            const parts = relativePath.split(path.sep);

            // Heurestics for metadata
            let category = "Women";
            let brand = "Orebi";
            let line = "Edition";
            let subCategory = "Accessories";

            // parts[0] -> femmes/hommes
            if (parts[0]?.toLowerCase() === "hommes") category = "Men";
            if (parts[0]?.toLowerCase() === "femmes") category = "Women";

            // parts[1] -> brand folder
            if (parts[1]) {
                const rawBrand = parts[1].toLowerCase();
                if (rawBrand.includes("chanel")) brand = "Chanel";
                else if (rawBrand.includes("dior")) brand = "Dior";
                else if (rawBrand.includes("saint_laurent")) brand = "Yves Saint Laurent";
                else if (rawBrand.includes("gautier")) brand = "Jean Paul Gaultier";
                else brand = capitalize(parts[1]);
            }

            // parts[2] -> line/collection
            if (parts[2]) {
                line = capitalize(parts[2]);
            }

            const productName = `${brand} ${line}`;
            const price = Math.floor(Math.random() * 150) + 80;

            const product = {
                name: productName,
                description: `Experience the captivating essence of ${productName}. Crafted for the modern individual, this luxury fragrance blends sophisticated notes to create an unforgettable aura of elegance and charm. Unveil your inner radiance with a masterpiece of olfactory art, designed to leave a lasting impression.`,
                price,
                discountedPercentage: Math.random() > 0.7 ? 10 : 0,
                stock: 50,
                category,
                brand,
                badge: Math.random() > 0.8,
                isAvailable: true,
                offer: Math.random() > 0.9,
                image: urlPath,
                images: [urlPath],
                tags: [brand, category, "Perfume", "Luxury"],
                _type: "new_arrivals",
            };

            await productModel.create(product);
            count++;
        }

        console.log(`\n🎉 SEED FINISHED: ${count} products added.`);
        process.exit(0);

    } catch (err) {
        console.error("❌ Seeding error:", err);
        process.exit(1);
    }
};

seedProducts();
