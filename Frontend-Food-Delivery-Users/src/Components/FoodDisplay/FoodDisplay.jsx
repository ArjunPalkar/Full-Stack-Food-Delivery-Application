import React, { useContext } from "react";

import { FoodItems } from "../FoodItems/FoodItems";
import { StoreContext } from "../Context/Storecontext";
import "./FoodDisplay.css"

export const FoodDisplay = ({ category }) => {
  const { foodList } = useContext(StoreContext);

  // Guard against undefined or empty data
  if (!Array.isArray(foodList)) {
    return (
      <div className="text-center mt-5">
        <h4>Loading food items...</h4>
      </div>
    );
  }

  const filteredFoods = foodList.filter(
    food => category === "All" || food.category === category
  );

  return (
    <div className="container mt-4">
      <div className="row">
        {filteredFoods.length > 0 ? (
          filteredFoods.map(item =>
            item?.id ? (
              <FoodItems
                key={item.id}
                id={item.id}
                name={item.name}
                description={item.description}
                imageUrl={item.imageUrl}
                price={item.price}
              />
            ) : null
          )
        ) : (
          <div className="col-12 text-center mt-4">
            <h4>No Food Found</h4>
          </div>
        )}
      </div>
    </div>
  );
};
