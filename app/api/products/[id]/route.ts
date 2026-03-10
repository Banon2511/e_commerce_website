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
            return [];
        }
        throw error;
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id);
        const updates = await request.json();
        const products = await getProducts();

        const index = products.findIndex((p: any) => p.id === id);
        if (index === -1) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        products[index] = { ...products[index], ...updates };

        await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2), "utf8");

        return NextResponse.json(products[index]);
    } catch (error) {
        console.error("Error updating product:", error);
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id);
        const products = await getProducts();

        const filteredProducts = products.filter((p: any) => p.id !== id);

        if (products.length === filteredProducts.length) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        await fs.writeFile(dataFilePath, JSON.stringify(filteredProducts, null, 2), "utf8");

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting product:", error);
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
    }
}
