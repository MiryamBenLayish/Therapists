import React from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./nav.css";

export const Nav = () => {
  
  const navigate = useNavigate();

  return (
    <div className="sidebar">

      <NavLink to="/my-profile" end className="sidebar-item">
        <span>הפרופיל שלי</span>
      </NavLink>

      <NavLink to="/update-profile" className="sidebar-item">
        <span>עדכון פרופיל</span>
      </NavLink>

      <NavLink to="/call-routers" className="sidebar-item">
        <span>נתבי שיחות</span>
      </NavLink>

      <NavLink to="/rules-tables" className="sidebar-item">
        <span>טבלאות כללים</span>
      </NavLink>

      <NavLink to="/relationships" className="sidebar-item">
        <span>קשרי מטפלים</span>
      </NavLink>

      <NavLink to="#" onClick={() => navigate(-1)} className="sidebar-item">
        חזרה
      </NavLink>
    </div>
  );
};