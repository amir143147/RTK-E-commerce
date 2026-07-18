import React, { useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { cart } from '../features/slice';

const Navbar = () => {


  let dispatch = useDispatch()
  let cartdata = useSelector((c) => {
    console.log(c.show.cdata)
    return c.show.cdata
  })
  return (

    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary ">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
        <div className=' w-100 text-center py-2 ' onClick={() => dispatch(cart(true))}>My cart {cartdata.length}</div>

      </nav>
    </div>
  )
}

export default Navbar
