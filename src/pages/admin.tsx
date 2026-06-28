import React, { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { GADGETS, CATEGORIES, type Gadget } from "@/data/gadgets";
import { ArrowLeft, Plus } from "lucide-react";

const initialForm = {
  name: "",
  brand: "",
  category: "Smart Home",
  price: "",
  originalPrice: "",
  rating: "4.5",
  reviewCount: "0",
  description: "",
  buyUrl: "",
  imageUrl: "",
  imageColor: "#111827",
  inStock: true,
  isNew: false,
};

const createProductId = (name: string) => {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 32);

  return `${slug || "product"}-${Date.now()}`;
};

export default function Admin() {
  const [form, setForm] = useState(initialForm);
  const [generatedId, setGeneratedId] = useState(() => createProductId(""));
  const [added, setAdded] = useState<Gadget[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

  const assetPath = `/assets/${generatedId}`;

  const handleChange = (key: keyof typeof initialForm, value: string | boolean) => {
    if (key === "name") {
      setGeneratedId(createProductId(String(value)));
    }
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const price = Number(form.price);
    const rating = Number(form.rating);
    const reviewCount = Number(form.reviewCount);

    if (!form.name.trim() || !form.brand.trim() || isNaN(price) || price <= 0) {
      setSuccessMessage("Please enter a valid product name, brand, and price.");
      return;
    }

    const defaultImageUrl = `/assets/${generatedId}/image.png`;
    const newProduct: Gadget = {
      id: generatedId,
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category as Gadget["category"],
      price,
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      rating: isNaN(rating) ? 0 : rating,
      reviewCount: isNaN(reviewCount) ? 0 : reviewCount,
      inStock: form.inStock,
      isNew: form.isNew,
      description: form.description.trim() || "No description provided.",
      specs: {
        "Primary Feature": "Created in Admin Panel",
      },
      buyUrl: form.buyUrl || "#",
      imageColor: form.imageColor || "#111827",
      imageUrl: form.imageUrl || defaultImageUrl,
    };

    GADGETS.unshift(newProduct);
    setAdded((prev) => [newProduct, ...prev]);
    setForm(initialForm);
    setSuccessMessage(`Added product "${newProduct.name}" successfully.`);

    window.setTimeout(() => {
      setSuccessMessage("");
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6 pb-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <p className="text-sm text-muted-foreground">Admin Panel</p>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Add New Product</h1>
          </div>
          <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Shop
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="border-border/60 bg-card p-4">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Product details</h2>
                    <p className="text-sm text-muted-foreground">Create mobile-ready products fast.</p>
                  </div>
                  <BadgeInteractive message={successMessage} />
                </div>
              </CardHeader>

              <CardContent className="grid gap-5">
                <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Product name">
                  <Input
                    value={form.name}
                    onChange={(event) => handleChange("name", event.target.value)}
                    placeholder="Smart Motion Lamp"
                  />
                </FormField>
                <FormField label="Product ID">
                  <Input
                    value={generatedId}
                    readOnly
                    className="cursor-not-allowed bg-muted/70 text-muted-foreground"
                  />
                </FormField>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Brand">
                  <Input
                    value={form.brand}
                    onChange={(event) => handleChange("brand", event.target.value)}
                    placeholder="Dwiti Enterprise"
                  />
                </FormField>
                <FormField label="Assets folder">
                  <Input
                    value={assetPath}
                    readOnly
                    className="cursor-not-allowed bg-muted/70 text-muted-foreground"
                  />
                </FormField>
              </div>
              <div className="rounded-2xl border border-border/50 bg-muted/20 p-4 text-sm text-muted-foreground">
                This product will use the folder <span className="font-semibold text-foreground">{assetPath}</span> inside <span className="font-semibold text-foreground">public/assets</span>.
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Category">
                  <Select value={form.category} onValueChange={(value) => handleChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue>{form.category}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.filter((category) => category !== "All").map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField label="Price (₹)">
                  <Input
                    type="number"
                    value={form.price}
                    onChange={(event) => handleChange("price", event.target.value)}
                    placeholder="299"
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Original price (optional)">
                  <Input
                    type="number"
                    value={form.originalPrice}
                    onChange={(event) => handleChange("originalPrice", event.target.value)}
                    placeholder="399"
                  />
                </FormField>
                <FormField label="Rating">
                  <Input
                    type="number"
                    value={form.rating}
                    onChange={(event) => handleChange("rating", event.target.value)}
                    placeholder="4.5"
                    min="0"
                    max="5"
                    step="0.1"
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Reviews count">
                  <Input
                    type="number"
                    value={form.reviewCount}
                    onChange={(event) => handleChange("reviewCount", event.target.value)}
                    placeholder="128"
                  />
                </FormField>
                <FormField label="Buy URL">
                  <Input
                    value={form.buyUrl}
                    onChange={(event) => handleChange("buyUrl", event.target.value)}
                    placeholder="https://example.com"
                  />
                </FormField>
              </div>

              <FormField label="Image URL">
                <Input
                  value={form.imageUrl}
                  onChange={(event) => handleChange("imageUrl", event.target.value)}
                  placeholder="https://.../product.jpg"
                />
              </FormField>

              <FormField label="Accent color">
                <Input
                  type="color"
                  value={form.imageColor}
                  onChange={(event) => handleChange("imageColor", event.target.value)}
                  className="h-11 rounded-xl px-3 py-0"
                />
              </FormField>

              <FormField label="Description">
                <Textarea
                  value={form.description}
                  onChange={(event) => handleChange("description", event.target.value)}
                  placeholder="Write a short product description..."
                  rows={5}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold">In stock</Label>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={form.inStock}
                      onCheckedChange={(value) => handleChange("inStock", value)}
                    />
                    <span className="text-sm text-muted-foreground">{form.inStock ? "Available" : "Out of stock"}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-sm font-semibold">New arrival</Label>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={form.isNew}
                      onCheckedChange={(value) => handleChange("isNew", value)}
                    />
                    <span className="text-sm text-muted-foreground">{form.isNew ? "Featured" : "Standard"}</span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Tap save to add new product data.</p>
                <p className="text-xs text-muted-foreground">All fields are responsive and mobile-friendly.</p>
              </div>
              <Button type="submit" variant="default" size="lg" className="w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                Save Product
              </Button>
            </CardFooter>
          </Card>
          </form>

          <div className="space-y-6">
            <Card className="border-border/60 bg-card p-4">
              <CardHeader>
                <div>
                  <h2 className="text-xl font-semibold">Live preview</h2>
                  <p className="text-sm text-muted-foreground">See the latest product added from this form.</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {added.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-border/60 p-6 text-center">
                    <p className="text-sm text-muted-foreground">No products added yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {added.slice(0, 3).map((product) => (
                      <div key={product.id} className="rounded-3xl border border-border/60 bg-muted/50 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <h3 className="font-semibold">{product.name}</h3>
                            <p className="text-sm text-muted-foreground">{product.brand}</p>
                          </div>
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">₹{product.price}</span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              {added.length > 0 && (
                <CardFooter>
                  <p className="text-xs text-muted-foreground">All admin products are added to the local app dataset.</p>
                </CardFooter>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold">{label}</Label>
      {children}
    </div>
  );
}

function BadgeInteractive({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-medium text-primary">
      {message || "Ready to add a product"}
    </div>
  );
}
