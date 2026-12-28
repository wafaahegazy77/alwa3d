import type { ReactNode } from "react";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import { scoped } from "@/lib/utils/cx";
import styles from "../session/styles/Auth.module.scss";

const cx = scoped(styles);

/** Centered card on the light background, without the footer. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell nav="solid" footer={false}>
      <main>
        <section className={`auth_sec ${cx("auth_sec section bg_light")}`}>
          <div className="container">
            <div className="row justify-content-center"><div data-motion="form" className="col-lg-7 col-xl-6">{children}</div></div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
