import React, { useRef } from "react";
import { categories } from "../../assets/assets";
import './ExploreMneu.css'

const ExploreMenu = ({ category, setCategory }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="explore-menu position-relative">
      <h1 className="d-flex align-items-center justify-content-between">
        Explore Our Menu
        <div className="d-flex">
          <i
            className="bi bi-arrow-left-circle scroll-icon me-2"
            onClick={scrollLeft}
            style={{ cursor: "pointer" }}
          ></i>
          <i
            className="bi bi-arrow-right-circle scroll-icon"
            onClick={scrollRight}
            style={{ cursor: "pointer" }}
          ></i>
        </div>
      </h1>

      <p className="text-muted mb-4">
        Explore curated lists of dishes from top categories
      </p>

      <div
        ref={scrollRef}
        className="d-flex gap-4 overflow-auto explore-menu-list py-3"
      >
        {categories.map((item, index) => (
          <div
            key={index}
            className="text-center explore-menu-list-item"
            onClick={() =>
              setCategory(prev =>
                prev === item.category ? "All" : item.category
              )
            }
          >
            <img
              src={item.icon}
              alt={item.category}
              height={128}
              width={128}
              className={
                item.category === category
                  ? "rounded-circle active"
                  : "rounded-circle"
              }
            />
            <p className="mt-2 fw-bold">{item.category}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
