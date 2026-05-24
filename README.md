# Minh Tú Cát Tường

Website thương mại cho thuê thiết bị sự kiện - Next.js 15 + Tailwind CSS v4 + Public Sans.

## Yêu cầu

- Node.js >= 18.18
- npm (đi kèm Node)

## Chạy local

```bash
npm install
cp .env.example .env
npm run dev
```

Mở `http://localhost:3000`.

## Cấu trúc trang

| Label (VI) | URL công khai (VI) | Code route (EN) |
|------------|--------------------|-----------------|
| Trang chủ | `/` | `app/page.tsx` (HomeLayoutA) |
| Trang chủ 2 | `/trang-chu-2` | `app/home-2/page.tsx` (HomeLayoutB) |
| Sản phẩm | `/san-pham` | `app/products/` |
| Chi tiết danh mục | `/san-pham/[slug]` | `app/products/[slug]/` |
| Giới thiệu | `/gioi-thieu` | `app/about/` |
| Tin tức | `/tin-tuc` | `app/news/` |
| Liên hệ | `/lien-he` | `app/contact/` |

URL tiếng Việt được rewrite về folder English trong [`next.config.ts`](next.config.ts).

## Design system

Tokens nằm trong [`src/app/globals.css`](src/app/globals.css):

| Token | Giá trị |
|-------|---------|
| `--background` | `#FAFAFA` |
| `--surface` | `#FFFFFF` |
| `--primary` | `#005ACE` |
| `--gradient-brand` | `linear-gradient(135deg, #005ACE, #3D7FD4)` |
| Blue scale | `--blue-50` → `--blue-900` |

**Typography:** Public Sans (Google Fonts), Bold 700 / Medium 500 / Regular 400 / Light 300.

**Grid (Figma 1440px):**
| Breakpoint | Margin | Gutter | Cols |
|------------|--------|--------|------|
| Desktop ≥1280 | 64 | 32 | 12 |
| Tablet 768-1023 | 32 | 24 | 8 |
| Mobile <768 | 16 | 16 | 4 |

## Menu - ẩn/hiện item

Bật/tắt menu item trong [`src/lib/navigation.ts`](src/lib/navigation.ts) bằng cờ `visible`. Phase 2 sẽ thay bằng Payload CMS collection `menu-items`.

## 2 trang chủ - cách xóa khi đã chọn

`src/app/page.tsx` có hằng số `ACTIVE_LAYOUT = "a" | "b"`. Khi user chốt layout:

1. Set `ACTIVE_LAYOUT` đúng layout chọn
2. Xóa file Home layout không dùng (`HomeLayoutA.tsx` hoặc `HomeLayoutB.tsx`)
3. Xóa folder `src/app/home-2/`
4. Xóa rewrite `/trang-chu-2` trong `next.config.ts`
5. Tắt `visible` của "Trang chủ 2" trong `navigation.ts`

## Lệnh

| Lệnh | Tác dụng |
|------|---------|
| `npm run dev` | Dev server với hot reload |
| `npm run build` | Build production |
| `npm run start` | Chạy build production |
| `npm run lint` | ESLint |

## Phase 2 - CMS

Phase tiếp theo sẽ tích hợp **Payload CMS** để admin upload sản phẩm, ảnh, video. Schema dự kiến trong file [`DEPLOY.md`](DEPLOY.md).
