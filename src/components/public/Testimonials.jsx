// src/components/public/Testimonials.jsx
//
// Shows client testimonials that an administrator approved and the client
// consented to publish. When there are none — or the API is unreachable — it
// renders nothing at all: no heading, no empty section, no placeholder.
//
// It intentionally emits no Review or aggregateRating structured data.
import { useEffect, useState } from "react";
import { testimonials as testimonialsApi } from "@/lib/api.js";
import { SectionHeader } from "@/components/public/PublicPageHeader.jsx";
import "@/styles/testimonials.css";

// One request per page load, shared by every placement of the component.
let cachedItems = null;
let pendingRequest = null;

function cleanItems(data) {
  const items = Array.isArray(data?.items) ? data.items : [];
  return items
    .filter((item) => item && typeof item.text === "string" && item.text.trim() && typeof item.name === "string" && item.name.trim())
    .map((item) => ({
      id: String(item.id || `${item.name}-${item.text.slice(0, 24)}`),
      name: item.name.trim(),
      roleBusiness: typeof item.roleBusiness === "string" ? item.roleBusiness.trim() : "",
      project: typeof item.project === "string" ? item.project.trim() : "",
      text: item.text.trim(),
    }));
}

function loadApprovedTestimonials() {
  if (cachedItems) return Promise.resolve(cachedItems);
  if (!pendingRequest) {
    pendingRequest = testimonialsApi.list()
      .then((data) => {
        cachedItems = cleanItems(data);
        return cachedItems;
      })
      // Any failure means "nothing to show"; a later page load tries again.
      .catch(() => [])
      .finally(() => { pendingRequest = null; });
  }
  return pendingRequest;
}

export default function Testimonials({
  title = "What clients say",
  eyebrow = "Client feedback",
  description = "",
  limit = 0,
  className = "",
}) {
  const [items, setItems] = useState(() => cachedItems || []);

  useEffect(() => {
    let active = true;
    loadApprovedTestimonials().then((next) => {
      if (active) setItems(next);
    });
    return () => { active = false; };
  }, []);

  const visible = limit > 0 ? items.slice(0, limit) : items;
  if (!visible.length) return null;

  return (
    <section className={`client-testimonials ${className}`.trim()} aria-label={title}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <ul className="client-testimonials-list">
        {visible.map((item) => (
          <li key={item.id}>
            <figure className="client-testimonial card-surface">
              <blockquote>{item.text}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {item.roleBusiness ? <span>{item.roleBusiness}</span> : null}
                {item.project ? <span>{item.project}</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
