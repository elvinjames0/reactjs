import React, { Component } from "react";

export default class AddToCart extends Component {
  render() {
    let { cart, handleChangeQuantity } = this.props;
    return (
      <div>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>
                    <img
                      style={{ width: "50px", height: "70px" }}
                      src={item.image}
                      alt=""
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>
                    <button
                      onClick={() => {
                        handleChangeQuantity(item.id, -1);
                      }}
                    >
                      -
                    </button>
                    <span>{item?.soLuong}</span>
                    <button
                      onClick={() => {
                        handleChangeQuantity(item.id, 1);
                      }}
                    >
                      +
                    </button>
                  </td>
                  <td>{item?.soLuong * item.price}</td>
                </tr>
              );
            })}
          </tbody>
          <h1>
            {cart.reduce((total, shoe) => {
              return total + shoe.price * shoe?.soLuong;
            }, 0)}
          </h1>
        </table>
      </div>
    );
  }
}
