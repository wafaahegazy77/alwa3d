import { productImageUrl, type ApiContentPage } from "@/lib/api/server";
import { pageDescription, pageTitle } from "@/lib/utils/text";
import BannerView from "./BannerView/BannerView";
import { bannerMedia } from "./bannerMedia.mjs";

export default function Banner({ page }: { page: ApiContentPage | null }) {
  const image = productImageUrl(page?.image);
  const media = productImageUrl(page?.media_url);
  const poster = productImageUrl(page?.poster_url);

  return (
    <BannerView
      title={pageTitle(page)}
      description={pageDescription(page)}
      media={bannerMedia({ media, type: page?.media_type, image, poster })}
    />
  );
}
