import React, { Component } from "react";
// {
//     "id": 7,
//     "name": "Adidas Ultraboost 4",
//     "alias": "adidas-ultraboost-4",
//     "price": 450,
//     "description": "The adidas Primeknit upper wraps the foot with a supportive fit that enhances movement.\r\n\r\n",
//     "shortDescription": "The midsole contains 20% more Boost for an amplified Boost feeling.\r\n\r\n",
//     "quantity": 854,
//     "image": "http://svcy3.myclass.vn/images/adidas-ultraboost-4.png"
// }
export default class ProductItem extends Component {
  render() {
    // console.log(this.props.data.id);

    let { name, price, image } = this.props.data;

    return (
      <div className="card col-3  ">
        <img src={image} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{price}</p>
          <a
            onClick={() => {
              this.props.handleThemSanPham(this.props.data);
            }}
            // this.props.data là nguyên 1 cái đối tượng trong mảng
            className="btn btn-warning"
          >
            Add to card
          </a>
        </div>
      </div>
    );
  }
}
