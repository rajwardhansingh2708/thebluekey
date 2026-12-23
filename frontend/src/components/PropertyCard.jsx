import {
  ShieldCheck,
  Sparkles,
  Heart,
  Star,
  MapPin,
  GraduationCap,
  ArrowLeftRight,
  Check,
  Home,
} from "lucide-react";

function PropertyCard({
  property,
  onViewDetails,
  onViewMap,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
}) {
  const rooms = Array.isArray(property.rooms) ? property.rooms : [];

  const prices = rooms
    .map((room) => room.price)
    .filter((price) => Number.isFinite(price));

  const minimumPrice = prices.length > 0 ? Math.min(...prices) : null;

  const hasReviews =
    Number.isFinite(Number(property.rating)) &&
    Number(property.reviews) > 0;

  const isVerified =
    property.verificationStatus === "VERIFIED" || property.verified === true;

  const hasImage =
    typeof property.image === "string" && property.image.trim() !== "";

  return (
    <article className="tbk-card">
      <div className="tbk-card-media">
        {hasImage ? (
          <img
            src={property.image}
            alt={`Room at ${property.name}`}
            loading="lazy"
          />
        ) : (
          <div className="tbk-card-placeholder">
            <Home size={28} />
            <strong>Photos coming soon</strong>
            <span>Images will be added shortly</span>
          </div>
        )}

        <span className="tbk-card-tag">
          {isVerified ? (
            <>
              <ShieldCheck size={14} /> Verified
            </>
          ) : (
            <>
              <Sparkles size={14} /> {property.tag || "New"}
            </>
          )}
        </span>

        <div className="tbk-card-top-actions">
          <button
            type="button"
            className={`tbk-card-compare ${isCompared ? "active" : ""}`}
            onClick={() => onToggleCompare && onToggleCompare(property)}
            title={isCompared ? "Remove from compare" : "Compare stay"}
          >
            {isCompared ? <Check size={14} /> : <ArrowLeftRight size={14} />}
          </button>

          <button
            type="button"
            className={`tbk-card-save ${isSaved ? "active" : ""}`}
            onClick={() => onToggleSave && onToggleSave(property)}
            aria-label={isSaved ? "Remove from saved" : "Save stay"}
          >
            <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>

        <span className="tbk-card-avail">{property.availability}</span>
      </div>

      <div className="tbk-card-body">
        <div className="tbk-card-row">
          <span className="tbk-card-type">
            {property.type} · {property.gender || "Unisex"}
          </span>

          {hasReviews ? (
            <span className="tbk-card-rating">
              <Star size={14} fill="currentColor" />
              {Number(property.rating).toFixed(1)}
              <small>({Number(property.reviews)})</small>
            </span>
          ) : (
            <span className="tbk-card-new-rating">No reviews yet</span>
          )}
        </div>

        <h3>{property.name}</h3>

        <p className="tbk-card-loc">
          <MapPin size={14} />
          <span>{property.location}</span>
        </p>

        {property.distanceFromCollege !== null &&
          property.distanceFromCollege !== undefined &&
          property.college && (
            <p className="tbk-card-college">
              <GraduationCap size={14} />
              <span>
                {property.distanceFromCollege} km from {property.college}
              </span>
            </p>
          )}

        <div className="tbk-card-chips">
          {rooms.length > 0 ? (
            rooms.map((room) => (
              <span
                key={room.id}
                className="tbk-chip-pill"
                title={`${room.type} — ₹${room.price.toLocaleString("en-IN")}/month`}
              >
                {room.shortLabel}
              </span>
            ))
          ) : (
            <span className="tbk-chip-pill">Room options coming soon</span>
          )}
        </div>

        <div className="tbk-card-foot">
          <div className="tbk-card-price">
            {minimumPrice !== null ? (
              <>
                ₹{minimumPrice.toLocaleString("en-IN")}
                <small> /month</small>
              </>
            ) : (
              <small>Price unavailable</small>
            )}
          </div>

          <div className="tbk-card-foot-btns">
            <button
              type="button"
              className="tbk-btn tbk-btn-outline"
              onClick={() => onViewMap && onViewMap(property)}
            >
              Map
            </button>
            <button
              type="button"
              className="tbk-btn tbk-btn-primary"
              onClick={() => onViewDetails && onViewDetails(property)}
            >
              View
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
