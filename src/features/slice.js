import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


//  let getapidata=createAsyncThunk("getdata",async ()=>{

//     let res=await fetch("https://fakestoreapi.com/products");
//     let result= await res.json();
//     return result;
//  })

const calculateTotals = (state) => {
    let total = 0;
    let qty = 0;

    state.cdata.forEach(item => {
        total += item.price * item.quantity;
        qty += item.quantity;
    });

    state.totalprice = total;
    state.qty = qty;
};

let newslice = createSlice({
    name: "slice",
    initialState: {
        cdata: [],
        loading: false,
        error: false,
        cart: false,
        qty: 0,
        totalprice: 0
    },
    reducers: {
        add: (state, action) => {

            let existitem = state.cdata.find((item) => {
                return item.id === action.payload.id
            })


            if (existitem) {

                existitem.quantity++;
            } else {
                state.cdata.push({ ...action.payload, quantity: 1 })
                //  return   {...state,cdata:[...state.cdata,{...action.payload, quantity:1}]}
            }

            calculateTotals(state);
            // state.totalprice +=action.payload.price * action.payload.quantity
            // state.qty += action.payload.quantity
        },
        cart: (state, action) => {
            state.cart = action.payload

        },
        remove: (state, action) => {

            state.cdata = state.cdata.filter((v, i) => v.id !== action.payload.id)


            calculateTotals(state);





            //       state.totalprice -=action.payload.price * action.payload.quantity
            // state.qty -= action.payload.quantity

        },
        increament: (state, action) => {
            let existitem = state.cdata.find((item) => {
                return item.id === action.payload.id
            })

            //   if(existitem){
            //     action.payload.quantity +=1 
            //   }else {
            //     action.payload.quantity
            //   }

            existitem ? existitem.quantity += 1 : action.payload.quantity
            //    item ?
            //          {...state,qty: state.qty+ 1}:
            //          {...state,qty:1}
            calculateTotals(state);
            //   state.totalprice +=action.payload.price * action.payload.quantity
            // state.qty += action.payload.quantity

        },
        decreament: (state, action) => {

            let existitem = state.cdata.find((item) => {
                return item.id === action.payload.id
            })

            existitem ? existitem.quantity > 1 ? existitem.quantity -= 1 : action.payload.quantity : action.payload.quantity
            calculateTotals(state);
            //   state.totalprice -=action.payload.price * action.payload.quantity
            //         state.qty -= action.payload.quantity
            // return {...state,qty:state.qty > 0? state.qty- 1:state.qty}

        },
    },

})

export let { add, cart, remove, increament, decreament } = newslice.actions
export default newslice.reducer
