# Deploy - Minh Tú Cát Tường

Hướng dẫn dev triển khai site lên tên miền.

## Tổng quan

```
GitHub repo  ──push main──▶  Vercel  ──serve──▶  minhtucattuong.vn
```

## 1. GitHub - mời dev

Owner (chủ repo) làm:

1. Tạo repo `minh-tu-cat-tuong` trên GitHub (Private khuyến nghị)
2. Settings → Collaborators → mời dev (role **Write** hoặc **Maintain**)
3. Dev clone bằng SSH/HTTPS - không cần password

```bash
git clone git@github.com:<owner>/minh-tu-cat-tuong.git
cd minh-tu-cat-tuong
npm install
cp .env.example .env
npm run dev
```

**Branch workflow:**
- `main` = production (auto deploy lên domain)
- Dev tạo feature branch → Pull Request → owner review → merge `main`

## 2. Vercel - import repo

Dev làm:

1. Đăng nhập [vercel.com](https://vercel.com) bằng GitHub
2. **Add New → Project** → chọn repo `minh-tu-cat-tuong`
3. Framework preset: **Next.js** (tự nhận diện)
4. **Environment Variables** → thêm từng biến trong `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` = `https://minhtucattuong.vn`
5. Deploy

Lần đầu deploy xong sẽ có URL tạm `*.vercel.app`. Push `main` sau đó tự build và deploy.

## 3. Tên miền - DNS

| Bước | Ai làm | Việc |
|------|--------|------|
| 1 | Owner | Mua domain (vd. `minhtucattuong.vn` ở Mắt Bão, GoDaddy) |
| 2 | Dev | Vercel project → **Settings → Domains** → Add `minhtucattuong.vn` |
| 3 | Vercel | Hiển thị bản ghi DNS cần trỏ (A record hoặc CNAME) |
| 4 | Owner | Vào nhà cung cấp domain → thêm DNS record theo Vercel hướng dẫn |
| 5 | — | Chờ DNS propagate (5-30 phút) |
| 6 | Vercel | Tự cấp SSL miễn phí - site live tại `https://minhtucattuong.vn` |

### Ví dụ DNS

| Type | Name | Value |
|------|------|-------|
| A | @ | `76.76.21.21` (Vercel cấp số IP chính xác) |
| CNAME | www | `cname.vercel-dns.com` |

## 4. Phân quyền

| Vai trò | GitHub | Vercel | Payload `/admin` | Domain DNS |
|---------|--------|--------|------------------|------------|
| **Owner** | Owner | Owner | Super admin | Quản lý registrar |
| **Dev** | Write/Maintain | Developer | Admin (Phase 2) | Không cần |
| **Editor nội dung** | Không cần | Không cần | Editor only (Phase 2) | Không cần |

## 5. Phase 2 - Payload CMS

Khi sẵn sàng thêm CMS:

```bash
npm install payload @payloadcms/db-postgres @payloadcms/next
```

Schema gợi ý:

```
collections/
├── menu-items.ts       # label, href, visible, order, type
├── pages.ts            # home, home-2, about + activeLayout
├── categories.ts       # 12 danh mục
├── products.ts         # name, slug, images[], video?, price
├── news-posts.ts       # title, body, coverImage, video?
└── media.ts            # upload ảnh + video
```

**Env cần thêm:**

```
DATABASE_URI=postgresql://...
PAYLOAD_SECRET=<random 32+ chars>
PAYLOAD_PUBLIC_SERVER_URL=https://minhtucattuong.vn
```

Admin panel: `https://minhtucattuong.vn/admin`

## 6. Quy chuẩn ảnh (handoff cho editor)

| Loại | Tỷ lệ | Kích thước tối thiểu |
|------|-------|---------------------|
| Sản phẩm | **5:4** | 1000×800px (khuyến nghị 1250×1000) |
| Thumbnail danh mục | 1:1 | 400×400px |
| Hero/banner | rộng | max 1440px |

Format: WebP hoặc JPEG, dung lượng < 500KB/ảnh.
