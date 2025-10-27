let USER = "user";
export const localStorageServices = {
  setUserInfor: (userInfor) => {
    let dataJSON = JSON.stringify(userInfor);
    localStorage.setItem(USER, dataJSON);
  },
  getUserInfor: () => {
    let dataJSON = localStorage.getItem(USER);
    if (dataJSON) {
      return JSON.parse(dataJSON);
    }
    return null;
  },
  removeUserInfor: () => {
    localStorage.removeItem(USER);
  },
};
// return null để xừ lý đăng xuất
