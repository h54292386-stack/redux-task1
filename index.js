const redux = require('redux')
const createStore = redux.createStore
const combaineReducers = redux.combineReducers

const BUY_CAKE = 'BUY_CAKE'
const BUY_ICECREAM = 'BUY_ICECREAM'

function buyCake (){
    return {
    type: BUY_CAKE,
    info: 'first redux action'
    }}

    function buyIceCream (){
      return{
        type:BUY_ICECREAM
      }
    }


// const initialState = {
//     numofCake :10,
//     numofIcecream :20
// }

const initialCakeState = {
    numofCake :10,
}

const initialIceCreamState = {
    numofIceCream :20
}

// const reducer = (state = initialState,action) =>{
//   switch(action.type){
//     case BUY_CAKE: return{
//         ...state,
//         numofCake:state.numofCake -1
//     }

//      case BUY_ICECREAM: return{
//         ...state,
//         numofIcecream:state.numofIcecream -1
//     }

//     default: return state
//   }
// }


const CakeReducer = (state = initialCakeState,action) =>{
  switch(action.type){
    case BUY_CAKE: return{
        ...state,
        numofCake:state.numofCake -1
    }
    default: return state
  }
}

const IceCreamReducer = (state = initialIceCreamState,action) =>{
  switch(action.type){
   
    case BUY_ICECREAM: return{
        ...state,
        numofIceCream:state.numofIceCream -1
    }
    default: return state
  }
}

const rootReducer = combaineReducers ({
 Cake: CakeReducer,
 IceCream:IceCreamReducer
})
const store = createStore(rootReducer)
console.log('initialState',store.getState())
const unsubscribe = store.subscribe(()=>console.log('updated state',store.getState()))
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyIceCream())
store.dispatch(buyIceCream())
store.dispatch(buyIceCream())
unsubscribe()

