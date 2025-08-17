import React, {useState} from "react";
import "./exploreMenu.css";
//bring menu details and pics from assets.js in imgs folder
import {menu_list} from "../../imgs/assets";

const exploreMenu = ({category, setCategory}) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore Our Menu</h1>
      <p className="explore-text">Choose from our diverse menu </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          
          //if we click on some pics/name, it will add the item to the category selected 
          //when we click on img ut gives active class name
          return (
            <div onClick={()=> setCategory(prev => prev===item.menu_name? "All":item.menu_name)}key={index} className="explore-menu-list-item">
              <img className ={category===item.menu_name? "active": ""}src={item.menu_image} />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr/>
    </div>
  );
};

export default exploreMenu;
