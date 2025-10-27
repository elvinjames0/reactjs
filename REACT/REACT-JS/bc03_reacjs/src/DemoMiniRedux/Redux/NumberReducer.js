let initialState = {
  number: 0,
};
export const NumberReducer = (state = initialState, action) => {
  switch (action.type) {
    case "tang so luong": {
      state.number++;
      return { ...state };
    }
    default:
      return state;
  }
};

// * đây là reducer nhỏ viết logic ở đây
