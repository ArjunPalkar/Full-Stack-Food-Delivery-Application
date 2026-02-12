import React, { useState } from 'react';
import { FoodDisplay } from '../../Components/FoodDisplay/FoodDisplay';
import "./ExploreFood.css"

export const ExploreFood = () => {
  const [category, setCategory] = useState('All');
  const [searchText, setSearchText] = useState('');

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // You can add any search logic here if needed
    console.log('Search submitted:', searchText);
  };

  // Reset filters
  const handleResetFilters = () => {
    setCategory('All');
    setSearchText('');
  };

  return (
    <>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <form onSubmit={handleSearchSubmit}>
              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="card-title mb-3">
                    <i className="bi bi-search me-2"></i>
                    Find Your Favorite Food
                  </h5>
                  
                  <div className="row g-3 align-items-center">
                    {/* Category Filter */}
                    <div className="col-md-4">
                      <label className="form-label fw-bold">Category</label>
                      <select
                        className="form-select"
                        value={category}
                        onChange={handleCategoryChange}
                      >
                        <option value="All">All Categories</option>
                        <option value="Biryani">Biryani</option>
                        <option value="Cake">Cakes</option>
                        <option value="Ice Creams">Ice Creams</option>
                        <option value="Pizza">Pizza</option>
                        <option value="Rolls">Rolls</option>
                        <option value="Salad">Salad</option>
                        <option value="Burger">Burger</option>
                        <option value="Chinese">Chinese</option>
                        <option value="South Indian">South Indian</option>
                        <option value="North Indian">North Indian</option>
                        <option value="Desserts">Desserts</option>
                      </select>
                    </div>

                    {/* Search Input */}
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Search</label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="bi bi-search"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search dishes, restaurants, or cuisines..."
                          value={searchText}
                          onChange={handleSearchChange}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="col-md-1 d-flex align-items-end">
                      <div className="d-flex gap-2 w-100">
                        <button 
                          className="btn btn-primary w-150" 
                          type="submit"
                        >
                          Search
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Active Filters Display */}
                  {(category !== 'All' || searchText) && (
                    <div className="mt-3">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <span className="text-muted">Active filters:</span>
                          {category !== 'All' && (
                            <span className="badge bg-primary ms-2">
                              Category: {category}
                              <button 
                                className="btn-close btn-close-white ms-1" 
                                style={{fontSize: '0.5rem'}}
                                onClick={() => setCategory('All')}
                                aria-label="Remove category filter"
                              ></button>
                            </span>
                          )}
                          {searchText && (
                            <span className="badge bg-info ms-2">
                              Search: {searchText}
                              <button 
                                className="btn-close btn-close-white ms-1" 
                                style={{fontSize: '0.5rem'}}
                                 
                                onClick={() => setSearchText('')}
                                aria-label="Clear search"
                              ></button>
                            </span>
                          )}
                        </div>
                        <button 
                          type="button" 
                          className="btn btn-sm btn-outline-secondary"
                          onClick={handleResetFilters}
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </form>

          
          </div>
        </div>
      </div>

      {/* Food Display Section */}
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="mb-4">
              <h3 className="mb-1">
                {category === 'All' ? 'All Foods' : `${category} Items`}
              </h3>
              {searchText && (
                <p className="text-muted">
                  Showing results for "{searchText}"
                </p>
              )}
            </div>
            
            {/* Pass both category and searchText to FoodDisplay */}
            <FoodDisplay category={category} searchText={searchText} />
          </div>
        </div>
      </div>
    </>
  );
};