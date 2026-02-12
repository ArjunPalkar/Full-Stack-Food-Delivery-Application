import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getAllFoods, deleteFood } from '../../services/foodService';
import './ListFood.css';

const ListFood = () => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await getAllFoods();
      setList(response.data);
    } catch (error) {
      toast.error('Server error while fetching foods');
      console.error(error);
    }
  };

  const removeFood = async (id) => {
    try {
      await deleteFood(id);
      toast.success('Food deleted successfully');
      fetchList();
    } catch (error) {
      toast.error('Error deleting food');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 col-md-10 card p-3">
        <h3 className="mb-4 text-center">Food List</h3>

        {list.length === 0 ? (
          <p className="text-center text-muted">No foods available</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        width={60}
                        height={60}
                        style={{ objectFit: 'cover', borderRadius: '6px' }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.price}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFood(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListFood;
