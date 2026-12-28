/** Shown when the API could not be reached, which is different from an empty result. */
export default function LoadError({ title, retryHref, text = "تأكد من اتصالك وحاول مرة أخرى." }: { title: string; retryHref: string; text?: string }) {
  return (
    <div className="text-center py-5" role="alert">
      <h2 className="color_primary fsz-25">{title}</h2>
      <p className="mb-3">{text}</p>
      <a href={retryHref} className="butn primary_border_butn mx-auto">إعادة المحاولة</a>
    </div>
  );
}
