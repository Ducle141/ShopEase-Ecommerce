import { ActionTypes } from "../constants/action-types";

const initialState = {
  cartItemNumbers: 0,
  carts: [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
};

// Helper function to find existing item index
const findItemIndex = (carts, id) => carts.findIndex((item) => item.id === id);

// Helper function to update item quantity
const updateItemQuantity = (carts, index, quantityChange) => {
  return carts.map((item, i) =>
    i === index ? { ...item, quantity: item.quantity + quantityChange } : item
  );
};

export const cartReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ActionTypes.GET_CART_ITEMS_NUMBERS:
      return state;

    case ActionTypes.ADD_TO_CART: {
      const existingIndex = findItemIndex(state.carts, payload.id);

      if (existingIndex !== -1) {
        // Item exists, increase quantity
        return {
          ...state,
          carts: updateItemQuantity(state.carts, existingIndex, 1),
          cartItemNumbers: state.cartItemNumbers + 1,
        };
      } else {
        // New item, add to cart
        return {
          ...state,
          carts: [...state.carts, { ...payload, quantity: 1 }],
          cartItemNumbers: state.cartItemNumbers + 1,
        };
      }
    }

    case ActionTypes.INCREASE_QUANTITY: {
      const existingIndex = findItemIndex(state.carts, payload.id);
      if (existingIndex === -1) return state;

      return {
        ...state,
        carts: updateItemQuantity(state.carts, existingIndex, 1),
        cartItemNumbers: state.cartItemNumbers + 1,
      };
    }
    case ActionTypes.DECREASE_QUANTITY: {
      const existingIndex = findItemIndex(state.carts, payload.id);
      if (existingIndex === -1) return state;

      const currentItem = state.carts[existingIndex];

      if (currentItem.quantity > 1) {
        // Decrease quantity
        return {
          ...state,
          carts: updateItemQuantity(state.carts, existingIndex, -1),
          cartItemNumbers:
            state.cartItemNumbers > 0 ? state.cartItemNumbers - 1 : 0,
        };
      } else {
        // Remove item if quantity would be 0
        return {
          ...state,
          carts: state.carts.filter((item) => item.id !== payload.id),
          cartItemNumbers:
            state.cartItemNumbers > 0 ? state.cartItemNumbers - 1 : 0,
        };
      }
    }
    case ActionTypes.DELETE_FROM_CART:
      return {
        ...state,
        carts: state.carts.filter((item) => item.id !== payload.id),
        cartItemNumbers:
          state.cartItemNumbers -
          (state.carts.find((item) => item.id === payload.id)?.quantity || 0),
      };
    case ActionTypes.GET_TOTAL_CART_AMOUNT: {
      const { total, quantity } = state.carts.reduce(
        (cartTotal, cartItem) => {
          const itemTotal = cartItem.price * cartItem.quantity;
          cartTotal.total += itemTotal;
          cartTotal.quantity += cartItem.quantity;
          return cartTotal;
        },
        { total: 0, quantity: 0 }
      );
      return {
        ...state,
        cartTotalAmount: parseFloat(total.toFixed(2)),
        cartTotalQuantity: quantity,
      };
    }
    case ActionTypes.EMPTY_CART:
      return {
        ...initialState,
      };
    default:
      return state;
  }
};
