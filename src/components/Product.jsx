import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { add, decreament, increament, remove } from '../features/slice';
import { ImCross } from "react-icons/im";
import { FcUpRight } from "react-icons/fc";


const Product = () => {


  let ca = useSelector((a) => {
    console.log(a.show.cdata.length)
    return a.show.cart
  })


  let ab = useSelector((b) => {
    console.log(b.show.cdata.length)
    return b.show
  })



  let dispatch = useDispatch();
  let [data, setdata] = useState([]);


  useEffect(() => {

    getdata();

  }, [])

  let getdata = async () => {

    let api = "https://fakestoreapi.com/products";
    let res = await fetch(api);
    let result = await res.json();
    console.log(result)
    setdata(result)
  }



  return (
    <div>
      <h1 className='text-center py-4'> Product Dashboard</h1>
      <div className='container'>
        <div className='row'>

          {
            ca ?

              // <div> cart data {ab.length} </div>
              <>
                <h1 className='text-center'>cart data</h1>
                {
                  ab.cdata.length === 0 ? <h1 style={{ textAlign: 'center', color: 'red', background: 'yellow', padding: '10px' }}>Your Cart is Empty.. Please Add product</h1> :
                    ab.cdata.map((va, id) => {
                      return (
                        <>


                          <div className="cart-container">
                            <h1>Your Cart 🛒</h1>
                            <div className="cart-item">
                              <img src={va.image} alt="product" />
                              <div className="item-details">
                                <h2>{va.title}</h2>

                                <div className="quantity">
                                  <button onClick={() => dispatch(decreament(va))}>-</button>
                                  <input type="text" value={va.quantity} />
                                  <button onClick={() => dispatch(increament(va))}> +</button>
                                </div>
                              </div>
                              <div className="item-total">
                                <p>$ {va.price * va.quantity}</p>
                                <button className="remove-btn" onClick={() => dispatch(remove(va))}>Remove</button>
                              </div>
                            </div>


                          </div>






                        </>

                      )
                    })

                }
                <div className="cart-summary">
                  <h2>Total:{ab.totalprice.toFixed(2)}</h2>
                  <button className="checkout-btn">Proceed to Checkout</button>
                </div>
              </>






              :
              data.map((v) => {
                return (<>
                  <div className='col-3'>

                    <div className="card mb-4" >
                      <div className='text-center'><img src={v.image} className="card-img-top " alt="pic" style={{ width: 200, height: 200 }} />
                        <div className="card-body">
                          <h5 className="card-title">{v.title}</h5>
                          <h5 className="card-title">{v.price}</h5>
                          <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                          <a href="#" className="btn btn-primary" onClick={() => dispatch(add(v))}>Add to cart</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </>)
              })
          }

        </div>
      </div>
    </div>
  )
}

export default Product
