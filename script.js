const redux = require("redux")

const createStore = redux.createStore
const combineReducers = redux.combineReducers


const BUY_CAKE = "BUY_CAKE";
const BUY_ICECREAM = "BUY_ICECREAM";

function buyCake() {
  return {
    type: BUY_CAKE,
    info: "First redux action",
  };
}
function buyIcecream() {
  return {
    type: BUY_ICECREAM
  };
}


const cakeInitialState = {
    numOfCakes: 10
}
const icecreamInitialState = {
    numOfIcecreams:20
}


const cakeReducer = (state = cakeInitialState, action) => {
  switch (action.type) {
    case BUY_CAKE:
      return {
        ...state,
        numOfCakes: state.numOfCakes - 1,
      };
    default:
      return state;
  }
};
const icecreamReducer = (state = icecreamInitialState, action) => {
  switch (action.type) {
    case BUY_ICECREAM:
      return {
        ...state,
        numOfIcecreams: state.numOfIcecreams - 1,
      };
    default:
      return state;
  }
};

const rootReducers = combineReducers({
    cake:cakeReducer,
    iceCream:icecreamReducer
})
const store = createStore(rootReducers)
console.log("Inital State",store.getState())
store.subscribe(()=>console.log("Updated State",store.getState())
)
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyCake())
store.dispatch(buyIcecream())
store.dispatch(buyIcecream())
store.dispatch(buyIcecream())
