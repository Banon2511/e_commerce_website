import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "products.json");

async function getProducts() {
    try {
        const fileContents = await fs.readFile(dataFilePath, "utf8");
        return JSON.parse(fileContents);
    } catch (error) {
        if ((error as any).code === 'ENOENT') {
            await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
            await fs.writeFile(dataFilePath, "[]", "utf-8");
            return [];
        }
        throw error;
    }
}

export async function GET() {
    try {
        const products = await getProducts();
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error reading products:", error);
        return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newProduct = await request.json();
        const products = await getProducts();

        // Auto-increment ID
        const maxId = products.reduce((max: number, p: any) => Math.max(max, p.id || 0), 0);
        newProduct.id = maxId + 1;

        // Set default status if missing
        if (!newProduct.status) {
            newProduct.status = "available";
        }

        products.push(newProduct);

        await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2), "utf8");

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        console.error("Error adding product:", error);
        return NextResponse.json({ error: "Failed to add product" }, { status: 500 });
    }
}
