export const metadata = {
  title: "Giới thiệu - Minh Tú Cát Tường",
};

export default function AboutPage() {
  return (
    <section className="container-site py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Giới thiệu
      </p>
      <h1 className="mt-2 text-3xl font-bold md:text-4xl">Minh Tú Cát Tường</h1>
      <div className="mt-6 max-w-3xl space-y-4 text-muted">
        <p>
          Minh Tú Cát Tường là đơn vị chuyên cho thuê thiết bị sự kiện với hơn
          12 nhóm sản phẩm: sân khấu, bàn ghế, dù che, dụng cụ teabreak, trụ
          inox, quạt công nghiệp...
        </p>
        <p>
          Chúng tôi phục vụ tiệc cưới, hội nghị, khai trương, triển lãm và sự
          kiện ngoài trời tại TP. Hồ Chí Minh cùng các tỉnh lân cận.
        </p>
        <p>
          Đội ngũ chuyên nghiệp, kho thiết bị đa dạng, giá thuê cạnh tranh -
          cam kết phản hồi báo giá trong 30 phút.
        </p>
      </div>
    </section>
  );
}
