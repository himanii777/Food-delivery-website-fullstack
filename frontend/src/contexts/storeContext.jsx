/*
think of Context as a global backpack for your React app.

normally, if you have some data at the top (say menuItems in App.js), you’d have to pass it down as props through many layers:
App → HomePage → Menu → MenuItem.

with Context, you put that data in the backpack once, and any component anywhere can pull it out, no matter how deep it is.

wrap the app component on index.js

*/
import { createContext } from 'react';
import { food_list } from '../imgs/assets';

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const contextValue = { food_list };
  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;



