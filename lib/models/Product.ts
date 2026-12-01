import mongoose, { Schema, Document } from 'mongoose';

// Interface para el Producto (Colchones, Almohadas, Bases, Combos)
export interface IProduct extends Document {
  name: string;
  slug: string;
  sku?: string;
  description: string;
  description_en?: string;
  price: number;
  images: string[];
  stock: number;
  category: string; // 'Colchones', 'Almohadas', 'Bases y Somieres', 'Protectores y Lencería', 'Combos Descanso'
  mattressSize?: string; // 'Individual', 'Matrimonial', 'Queen Size', 'King Size'
  firmness?: string; // 'Suave', 'Media', 'Firme', 'Ortopédico', 'Extra Firme'
  structureType?: string; // 'Resortes Pocket', 'Resortes Bonnell', 'Espuma Alta Densidad', 'Memory Foam', 'Híbrido'
  warrantyYears?: number;
  pillowTop?: string;
  heightCm?: number;
  brand?: string;
  flowerType?: string;
  dimensions?: string;
  careInstructions?: string;
  addons?: mongoose.Types.ObjectId[] | any[];
  variants?: mongoose.Types.ObjectId[] | any[];
  badge?: string;
  isActive?: boolean;
  flowerCount?: number;
  bouquetType?: string;
  features?: any[];
  availableColors?: string[];
  stemTiers?: Array<{ label: string; stems: number; price: number }>;
  pricePerExtraRose?: number;
  seo?: {
    title?: string;
    description?: string;
  };
  isDeleted?: boolean;
  deletedAt?: Date | null;
  createdAt?: Date;
}

const ProductSchema: Schema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  sku: { type: String, default: "" },
  description: { type: String, required: true },
  description_en: { type: String, default: "" },
  price: { type: Number, required: true },
  images: [{ type: String }],
  stock: { type: Number, default: 0 },
  category: { type: String, required: true },
  mattressSize: { type: String, default: "" },
  firmness: { type: String, default: "" },
  structureType: { type: String, default: "" },
  warrantyYears: { type: Number, default: 5 },
  pillowTop: { type: String, default: "" },
  heightCm: { type: Number, default: 28 },
  brand: { type: String, default: "La Mega Tienda del Colchón" },
  flowerType: { type: String, default: "" },
  dimensions: { type: String, default: "" },
  careInstructions: { type: String, default: "" },
  addons: [{ type: Schema.Types.ObjectId, ref: 'Addon' }],
  variants: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  badge: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false, index: true },
  deletedAt: { type: Date, default: null },
  flowerCount: { type: Number, default: 0 },
  bouquetType: { type: String, default: "" },
  availableColors: [{ type: String }],
  stemTiers: [{ label: String, stems: Number, price: Number }],
  pricePerExtraRose: { type: Number, default: 0 },
  features: [{ label: String, value: String }],
  seo: {
    title: { type: String },
    description: { type: String }
  },
  createdAt: { type: Date, default: Date.now }
});

ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ isActive: 1, createdAt: -1 });

export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

ProductSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    const name = this.get('name') as string;
    this.set('slug', slugify(name));
  }
  next();
});

export const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
