import React, { Component } from "react";
import AddToCart from "./AddToCart";
import shoeList from "./dataShoeList.json";
export default class renderShoeList extends Component {
  state = {
    cart: [],
  };

  handleAddToCart = (shoe) => {
    let cloneCart = [...this.state.cart];
    let index = cloneCart.findIndex((item) => {
      return item.id == shoe.id;
    });
    if (index == -1) {
      let newShoe = { ...shoe, soLuong: 1 };
      cloneCart.push(newShoe);
    } else {
      cloneCart[index].soLuong++;
    }
    this.setState({ cart: cloneCart });
  };

  handleChangeQuantity = (id, value) => {
    let cloneCart = [...this.state.cart];
    let index = cloneCart.findIndex((e, i) => {
      return e.id == id;
    });
    if (index !== -1) {
      cloneCart[index].soLuong += value;
    }
    if (cloneCart[index].soLuong == 0) {
      cloneCart.splice(index, 1);
    }
    this.setState({ cart: cloneCart });
  };
  renderShoeList = () => {
    return shoeList.map((item, index) => {
      return (
        <div className="card col-4" style={{ width: "18rem" }}>
          <img src={item.image} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            <h5 className="text-danger">Price:{item.price}$</h5>
            <p className="card-text">{item.description}</p>
            <button
              key={index}
              onClick={() => {
                this.handleAddToCart(item);
              }}
              className="btn btn-primary"
            >
              Add to cart
            </button>
          </div>
        </div>
      );
    });
  };
  render() {
    return (
      <div>
        <div className="row container mx-auto">{this.renderShoeList()}</div>
        <div>
          <AddToCart
            cart={this.state.cart}
            handleChangeQuantity={this.handleChangeQuantity}
          />
        </div>
      </div>
    );
  }
}
