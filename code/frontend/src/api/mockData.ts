// 백엔드 API가 준비되기 전까지 쓰는 임시 데이터입니다.
// API 연결 후에는 이 파일 대신 src/api 의 요청 함수로 교체합니다.
import {
  Monitor, Laptop, Smartphone, Bike, Shirt, Footprints,
  Package, Camera, Gamepad2, Armchair, Music, Tent, type LucideIcon,
} from 'lucide-react';

export type Category = { id: string; name: string; icon: LucideIcon };
export type Product = { id: number; name: string; brand: string; price: string };

export const categories: Category[] = [
  { id: 'pc', name: '컴퓨터', icon: Monitor },
  { id: 'laptop', name: '노트북', icon: Laptop },
  { id: 'phone', name: '핸드폰', icon: Smartphone },
  { id: 'bike', name: '자전거', icon: Bike },
  { id: 'cloth', name: '의류', icon: Shirt },
  { id: 'shoes', name: '신발', icon: Footprints },
  { id: 'goods', name: '굿즈', icon: Package },
  { id: 'camera', name: '카메라', icon: Camera },
  { id: 'game', name: '게임기', icon: Gamepad2 },
  { id: 'furniture', name: '가구', icon: Armchair },
  { id: 'music', name: '악기', icon: Music },
  { id: 'camping', name: '캠핑', icon: Tent },
];

export const products: Product[] = [
  { id: 1, name: 'MacBook Pro 14 M3', brand: 'Apple', price: '2,390,000원' },
  { id: 2, name: 'QuietComfort Ultra', brand: 'Bose', price: '499,000원' },
  { id: 3, name: 'G Pro X Superlight 2', brand: 'Logitech', price: '199,000원' },
  { id: 4, name: 'EOS R6 Mark II', brand: 'Canon', price: '3,190,000원' },
  { id: 5, name: 'PlayStation 5 Slim', brand: 'Sony', price: '558,000원' },
  { id: 6, name: 'Herman Miller Aeron', brand: 'Furniture', price: '2,100,000원' },
  { id: 7, name: 'Instax Mini 12', brand: 'Fujifilm', price: '110,000원' },
  { id: 8, name: 'Keychron Q1 Pro', brand: 'Keychron', price: '240,000원' },
];

export const wishlistItems: Product[] = products.slice(0, 2);

export const recentSearches = ['맥북 air', '나이키 조던', '캠핑 텐트'];
