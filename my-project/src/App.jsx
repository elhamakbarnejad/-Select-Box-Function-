import React, { useState } from "react";
import "./App.css";
import fields from "../data/fields.js";
import Articel from "./components/Articel";
export default function App() {
  const [programFields] = useState(fields);
  const [mainField, setMainField] = useState("-1");
  const [subFields, setsubFields] = useState([]);

  const setsubFieldsHandler = (newValue) => {
    const mainField = programFields.find((item) => {
      return item.id === newValue;
    });
    setsubFields(mainField.technologies);
  };
  return (
    <>
      <div id="card">
        <div id="header">
          <h1 className="title">مسیر سبز - راهنمای مسیر شما</h1>
        </div>
        <div id="content">
          <div>
            <select
              id="select-category"
              value={mainField}
              onChange={(e) => {
                setMainField(e.target.value);
                if (e.target.value === "-1") {
                  setsubFields([]);
                } else {
                  setsubFieldsHandler(e.target.value);
                }
              }}
            >
              <option value="-1">رشته مورد نظر را انخاب نمایید...</option>
              {programFields.map((program) => {
                return (
                  <option key={program.id} value={program.id}>
                    {program.title}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            {mainField !== "-1" && (
              <div className="selected-category-show">
                <span> نقشه اختصاصی شما برای </span>
                <span id="selected-roadmap-title"> {mainField} </span>:
              </div>
            )}
          </div>
          {subFields.map((item) => {
            return <Articel {...item} key={item.id}></Articel>;
          })}
          {/* <!-- is-empty className --> */}

          <div id="roadmap">
            {mainField === "-1" && (
              <div className="empty-list">
                <p>در ابتدا لطفا حوزه مورد نظر خود را انتخاب فرمایید</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div id="background"></div>
    </>
  );
}
