import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import { addFood } from '../../services/foodService';
import { toast } from 'react-toastify';

const AddFood = () => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  // Handle input changes
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image selection
  const onImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be less than 2MB');
      return;
    }

    setImage(file);
  };

  // Submit form
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error('Please select an image');
      return;
    }

    try {
      await addFood(data, image);
      toast.success('Food added successfully');

      setData({
        name: '',
        description: '',
        price: '',
        category: '',
      });
      setImage(null);
    } catch (error) {
      toast.error('Error adding food');
      console.error(error);
    }
  };

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div className="container">
      <div className="row mt-2">
        <div className="card col-md-4">
          <div className="card-body">
            <h2 className="mb-4">Add Food</h2>

            <form onSubmit={onSubmitHandler}>
              {/* Image */}
              <div className="mb-3">
                <label htmlFor="image">
                  <img
                    src={image ? URL.createObjectURL(image) : assets.upload}
                    alt="Upload"
                    width={98}
                    style={{ cursor: 'pointer' }}
                  />
                </label>
                <input
                  type="file"
                  id="image"
                  hidden
                  accept="image/*"
                  onChange={onImageChange}
                />
              </div>

              {/* Name */}
              <input
                className="form-control mb-3"
                name="name"
                placeholder="Chicken Biryani"
                value={data.name}
                onChange={onChangeHandler}
                required
              />

              {/* Description */}
              <textarea
                className="form-control mb-3"
                rows="4"
                name="description"
                placeholder="Write content here..."
                value={data.description}
                onChange={onChangeHandler}
                required
              />

              {/* Category */}
              <select
                className="form-control mb-3"
                name="category"
                value={data.category}
                onChange={onChangeHandler}
                required
              >
                <option value="">Select category</option>
                <option value="Cake">Cake</option>
                <option value="Biryani">Biryani</option>
                <option value="Burger">Burger</option>
                <option value="Pizza">Pizza</option>
                <option value="Chinese">Chinese</option>
                <option value="Rolls">Rolls</option>
                <option value="Ice-cream">Ice-cream</option>
                <option value="Salad">Salad</option>
              </select>

              {/* Price */}
              <input
                type="number"
                className="form-control mb-3"
                name="price"
                placeholder="Price"
                value={data.price}
                onChange={onChangeHandler}
                required
                min="1"
              />

              <button className="btn btn-primary w-100">
                Save
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;
