import type { ReactNode } from "react";
import { asset, cx } from "@/lib/cx";
import type { Photo } from "@/content";

/**
 * Small building blocks used by every section.
 * `id` links a block to its rules in /styles (".elementor-element-<id>").
 */
type BlockProps = {
  id: string;
  /** HTML id, used by the menu links (#products, #contact…). */
  anchor?: string;
  className?: string;
  /** Entrance animation played when the block scrolls into view. */
  animation?: "fadeInDown" | "fadeInLeft" | "fadeInRight";
  /** Opens the product popup with this id on click. */
  popup?: string;
};

export function Widget({ id, anchor, className, animation, popup, type, children }: BlockProps & { type: string; children?: ReactNode }) {
  return (
    <div
      id={anchor}
      className={cx(
        "elementor-element",
        `elementor-element-${id}`,
        "elementor-widget",
        `elementor-widget-${type}`,
        className,
        animation && "elementor-invisible",
      )}
      data-animation={animation}
      data-popup={popup}
    >
      <div className="elementor-widget-container">{children}</div>
    </div>
  );
}

export function Container({
  id,
  anchor,
  className,
  animation,
  parent,
  boxed,
  children,
}: BlockProps & { parent?: boolean; boxed?: boolean; children?: ReactNode }) {
  return (
    <div
      id={anchor}
      className={cx(
        "elementor-element",
        `elementor-element-${id}`,
        "e-con",
        "e-flex",
        boxed ? "e-con-boxed" : "e-con-full",
        parent ? "e-parent" : "e-child",
        className,
        animation && "elementor-invisible",
      )}
      data-animation={animation}
    >
      {boxed ? <div className="e-con-inner">{children}</div> : children}
    </div>
  );
}

export function Heading({
  as: Tag = "h2",
  href,
  children,
  ...block
}: BlockProps & { as?: "h1" | "h2" | "h3" | "h4"; href?: string; children: ReactNode }) {
  return (
    <Widget type="heading" {...block}>
      <Tag className="elementor-heading-title elementor-size-default">{href ? <a href={href}>{children}</a> : children}</Tag>
    </Widget>
  );
}

export function Picture({
  src,
  width,
  height,
  alt = "",
  ...block
}: BlockProps & { src: string | null; width?: number; height?: number; alt?: string }) {
  return (
    <Widget type="image" {...block}>
      {/* `src={null}`: the file no longer exists on the original site, which shows an empty line here. */}
      {src ? <img src={asset(src)} width={width} height={height} alt={alt} loading="lazy" decoding="async" /> : "\u00a0"}
    </Widget>
  );
}

export function ImageBox({
  image,
  title,
  text,
  as: Tag = "h3",
  href,
  ...block
}: BlockProps & { image?: Photo; title?: string; text?: string; as?: "h2" | "h3" | "h4"; href?: string }) {
  return (
    <Widget type="image-box" {...block}>
      <div className="elementor-image-box-wrapper">
        {image && (
          <figure className="elementor-image-box-img">
            <img src={asset(image.src)} width={image.width} height={image.height} alt="" loading="lazy" decoding="async" />
          </figure>
        )}
        {(title || text) && (
          <div className="elementor-image-box-content">
            {title && <Tag className="elementor-image-box-title">{href ? <a href={href}>{title}</a> : title}</Tag>}
            {text && <p className="elementor-image-box-description">{text}</p>}
          </div>
        )}
      </div>
    </Widget>
  );
}

export function Button({ href, size = "sm", children, ...block }: BlockProps & { href?: string; size?: string; children: ReactNode }) {
  return (
    <Widget type="button" {...block}>
      <div className="elementor-button-wrapper">
        <a className={cx("elementor-button", "elementor-button-link", `elementor-size-${size}`)} href={href}>
          <span className="elementor-button-content-wrapper">
            <span className="elementor-button-text">{children}</span>
          </span>
        </a>
      </div>
    </Widget>
  );
}

export function Divider(block: BlockProps) {
  return (
    <Widget type="divider" {...block}>
      <div className="elementor-divider">
        <span className="elementor-divider-separator" />
      </div>
    </Widget>
  );
}

export function LinkList({ links, inline, ...block }: BlockProps & { links: { label: string; href: string }[]; inline?: boolean }) {
  return (
    <Widget type="icon-list" {...block}>
      <ul className={cx("elementor-icon-list-items", inline && "elementor-inline-items")}>
        {links.map((link) => (
          <li key={link.label} className={cx("elementor-icon-list-item", inline && "elementor-inline-item")}>
            <a href={link.href}>
              <span className="elementor-icon-list-text">{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

export function GoogleMap({ address, ...block }: BlockProps & { address: string }) {
  return (
    <Widget type="google_maps" {...block}>
      <div className="elementor-custom-embed">
        <iframe
          loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=m&z=10&output=embed&iwloc=near`}
          title={address}
        />
      </div>
    </Widget>
  );
}

/** Font Awesome names that differ from the network name. */
const ICONS: Record<string, string> = { facebook: "facebook-f", snapchat: "snapchat-ghost", linkedin: "linkedin-in" };

export function SocialIcons({ links, ...block }: BlockProps & { links: { network: string; url: string }[] }) {
  return (
    <Widget type="social-icons" {...block}>
      <div className="elementor-social-icons-wrapper elementor-grid" role="list">
        {links.map((link, i) => [
          <span key={i} className="elementor-grid-item" role="listitem">
            <a
              className={cx("elementor-icon elementor-social-icon", `elementor-social-icon-${link.network}`)}
              href={link.url}
              target="_blank"
              rel="noopener"
            >
              <span className="elementor-screen-only">{link.network}</span>
              <i aria-hidden="true" className={`fab fa-${ICONS[link.network] ?? link.network}`} />
            </a>
          </span>,
          " ",
        ])}
      </div>
    </Widget>
  );
}
